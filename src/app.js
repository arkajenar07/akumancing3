import {
  getAllVisitors,
  addVisitor,
  updateVisitor,
  deleteVisitor
} from "./state.js";

const form = document.querySelector("#visitor-form");
const nameInput = document.querySelector("#visitor-name");
const phoneInput = document.querySelector("#phone");
const packageInput = document.querySelector("#fishing-package");
const ticketInput = document.querySelector("#ticket-count");
const visitorIdInput = document.querySelector("#visitor-id");
const visitorList = document.querySelector("#visitor-list");
const message = document.querySelector("#message");
const submitButton = document.querySelector("#submit-button");
const cancelButton = document.querySelector("#cancel-button");

function showMessage(text) {
  message.textContent = text;
}

function resetForm() {
  form.reset();
  visitorIdInput.value = "";
  submitButton.textContent = "Tambah Pengunjung";
  cancelButton.hidden = true;
}

function renderVisitors() {
  visitorList.replaceChildren();

  const visitors = getAllVisitors();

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

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => {
      startEdit(visitor.id);
    });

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

function validateForm(name, phone, fishingPackage, ticketCount) {
  if (name.trim() === "") {
    return "Nama pemancing wajib diisi.";
  } else if (phone.trim() === "") {
    return "Nomor HP wajib diisi.";
  } else if (!/^\d{10,15}$/.test(phone)) {
    return "Nomor HP harus terdiri dari 10 sampai 15 angka.";
  } else if (fishingPackage === "") {
    return "Silakan pilih paket memancing.";
  } else if (ticketCount === "" || Number(ticketCount) < 1) {
    return "Jumlah tiket minimal 1.";
  }

  return "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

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

  if (errorMessage !== "") {
    showMessage(errorMessage);
    return;
  }

  const visitorData = {
    name: name.trim(),
    phone: phone.trim(),
    fishingPackage,
    ticketCount: Number(ticketCount)
  };

  if (visitorIdInput.value === "") {
    addVisitor(visitorData);
    showMessage("Data pengunjung berhasil ditambahkan.");
  } else {
    updateVisitor(visitorIdInput.value, visitorData);
    showMessage("Data pengunjung berhasil diperbarui.");
  }

  resetForm();
  renderVisitors();
});

function startEdit(id) {
  const visitor = getAllVisitors().find((item) => item.id === id);

  if (!visitor) {
    showMessage("Data pengunjung tidak ditemukan.");
    return;
  }

  visitorIdInput.value = visitor.id;
  nameInput.value = visitor.name;
  phoneInput.value = visitor.phone;
  packageInput.value = visitor.fishingPackage;
  ticketInput.value = visitor.ticketCount;

  submitButton.textContent = "Simpan Perubahan";
  cancelButton.hidden = false;
  showMessage("Mode edit: silakan ubah data pengunjung.");
}

function handleDelete(id) {
  const confirmed = confirm("Yakin ingin menghapus data pengunjung ini?");

  if (confirmed) {
    const success = deleteVisitor(id);

    if (success) {
      showMessage("Data pengunjung berhasil dihapus.");
      resetForm();
      renderVisitors();
    } else {
      showMessage("Data pengunjung tidak ditemukan.");
    }
  }
}

cancelButton.addEventListener("click", () => {
  resetForm();
  showMessage("Edit dibatalkan.");
});

renderVisitors();
