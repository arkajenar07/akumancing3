
import {
    getAllVisitorsAsync,
    getVisitorByIdAsync,
    addVisitorAsync,
    updateVisitorAsync,
    deleteVisitorAsync
} from "./async.js";

// Mengambil elemen HTML
const form = document.querySelector("#visitor-form");

const nameInput = document.querySelector("#visitor-name");
const phoneInput = document.querySelector("#phone");
const packageInput = document.querySelector("#fishing-package");
const ticketInput = document.querySelector("#ticket-count");

const visitorIdInput = document.querySelector("#visitor-id");

const visitorList = document.querySelector("#visitor-list");
const visitorTotal = document.querySelector("#visitor-total");

const message = document.querySelector("#message");
const loadingIndicator = document.querySelector("#loading-indicator");

const submitButton = document.querySelector("#submit-button");
const cancelButton = document.querySelector("#cancel-button");

let isLoading = false;

// Menampilkan pesan
function showMessage(text) {
    message.textContent = text;
}

// Mengatur kondisi loading
function setLoading(loading) {
    isLoading = loading;

    loadingIndicator.hidden = !loading;

    form.querySelectorAll("input, select, button").forEach((element) => {
        element.disabled = loading;
    });

    visitorList.querySelectorAll("button").forEach((button) => {
        button.disabled = loading;
    });
}

// Mengembalikan form ke kondisi awal
function resetForm() {
    form.reset();

    visitorIdInput.value = "";

    submitButton.textContent = "Tambah Pengunjung";

    cancelButton.hidden = true;
}

// Validasi form
function validateForm(name, phone, fishingPackage, ticketCount) {
    if (name.trim() === "") {
        return "Nama pemancing wajib diisi.";
    }

    if (phone.trim() === "") {
        return "Nomor HP wajib diisi.";
    }

    if (!/^\d{10,15}$/.test(phone.trim())) {
        return "Nomor HP harus terdiri dari 10 sampai 15 angka.";
    }

    if (fishingPackage === "") {
        return "Silakan pilih paket memancing.";
    }

    if (
        ticketCount === "" ||
        !Number.isInteger(Number(ticketCount)) ||
        Number(ticketCount) < 1
    ) {
        return "Jumlah tiket minimal 1 dan harus berupa bilangan bulat.";
    }

    return "";
}

// Menampilkan data pengunjung
function renderVisitors(visitors) {
    visitorList.replaceChildren();

    visitorTotal.textContent = visitors.length;

    if (visitors.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.textContent = "Belum ada data pengunjung.";

        row.appendChild(cell);
        visitorList.appendChild(row);

        return;
    }

    visitors.forEach((visitor) => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = visitor.name;

        const phoneCell = document.createElement("td");
        phoneCell.textContent = visitor.phone;

        const packageCell = document.createElement("td");
        packageCell.textContent = visitor.fishingPackage;

        const ticketCell = document.createElement("td");
        ticketCell.textContent = visitor.ticketCount;

        const actionCell = document.createElement("td");

        // Tombol edit
        const editButton = document.createElement("button");

        editButton.type = "button";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            startEdit(visitor.id);
        });

        // Tombol hapus
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.textContent = "Hapus";

        deleteButton.addEventListener("click", () => {
            handleDelete(visitor.id);
        });

        actionCell.append(editButton, deleteButton);

        row.append(
            nameCell,
            phoneCell,
            packageCell,
            ticketCell,
            actionCell
        );

        visitorList.appendChild(row);
    });
}

// GET: Memuat seluruh pengunjung
async function loadVisitors() {
    setLoading(true);

    visitorList.innerHTML = `
        <tr>
            <td colspan="5">Memuat data pengunjung...</td>
        </tr>
    `;

    try {
        const response = await getAllVisitorsAsync();

        if (!response.success) {
            throw new Error(response.message);
        }

        renderVisitors(response.data);

        showMessage("Data pengunjung berhasil dimuat.");

    } catch (error) {
        showMessage(`Gagal memuat data: ${error.message}`);

        visitorList.innerHTML = `
            <tr>
                <td colspan="5">Gagal memuat data pengunjung.</td>
            </tr>
        `;

    } finally {
        setLoading(false);
    }
}

// POST dan PUT: Menambah atau memperbarui pengunjung
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isLoading) return;

    const name = nameInput.value;
    const phone = phoneInput.value;
    const fishingPackage = packageInput.value;
    const ticketCount = ticketInput.value;

    const errorMessage = validateForm(
        name,
        phone,
        fishingPackage,
        ticketCount
    );

    if (errorMessage) {
        showMessage(errorMessage);
        return;
    }

    const visitorData = {
        name: name.trim(),
        phone: phone.trim(),
        fishingPackage,
        ticketCount: Number(ticketCount)
    };

    const visitorId = visitorIdInput.value;

    setLoading(true);

    try {
        let response;

        if (visitorId === "") {
            // POST
            response = await addVisitorAsync(visitorData);

        } else {
            // PUT
            response = await updateVisitorAsync(
                visitorId,
                visitorData
            );
        }

        if (!response.success) {
            throw new Error(response.message);
        }

        showMessage(
            visitorId === ""
                ? "Pengunjung berhasil ditambahkan."
                : "Data pengunjung berhasil diperbarui."
        );

        resetForm();

        await loadVisitors();

    } catch (error) {
        showMessage(`Operasi gagal: ${error.message}`);

    } finally {
        setLoading(false);
    }
});

// GET: Mengambil satu pengunjung untuk diedit
async function startEdit(id) {
    if (isLoading) return;

    setLoading(true);

    try {
        const response = await getVisitorByIdAsync(id);

        if (!response.success) {
            throw new Error(response.message);
        }

        const visitor = response.data;

        visitorIdInput.value = visitor.id;

        nameInput.value = visitor.name;
        phoneInput.value = visitor.phone;
        packageInput.value = visitor.fishingPackage;
        ticketInput.value = visitor.ticketCount;

        submitButton.textContent = "Simpan Perubahan";

        cancelButton.hidden = false;

        showMessage("Mode edit: silakan ubah data pengunjung.");

    } catch (error) {
        showMessage(`Gagal mengambil data: ${error.message}`);

    } finally {
        setLoading(false);
    }
}

// DELETE: Menghapus pengunjung
async function handleDelete(id) {
    if (isLoading) return;

    const confirmed = confirm(
        "Yakin ingin menghapus data pengunjung ini?"
    );

    if (!confirmed) return;

    setLoading(true);

    try {
        const response = await deleteVisitorAsync(id);

        if (!response.success) {
            throw new Error(response.message);
        }

        if (visitorIdInput.value === String(id)) {
            resetForm();
        }

        showMessage("Pengunjung berhasil dihapus.");

        await loadVisitors();

    } catch (error) {
        showMessage(`Gagal menghapus data: ${error.message}`);

    } finally {
        setLoading(false);
    }
}

// Membatalkan mode edit
cancelButton.addEventListener("click", () => {
    if (isLoading) return;

    resetForm();

    showMessage("Mode edit dibatalkan.");
});

// Inisialisasi aplikasi
loadVisitors();
