const STORAGE_KEY = "kolamstrike_visitors";

// Mengambil data dari localStorage
function loadFromStorage() {
    try {
        const savedVisitors = localStorage.getItem(STORAGE_KEY);

        if (!savedVisitors) {
            return [];
        }

        const parsedVisitors = JSON.parse(savedVisitors);

        if (!Array.isArray(parsedVisitors)) {
            throw new Error("Format data tidak valid.");
        }

        return parsedVisitors;

    } catch (error) {
        console.error("Gagal membaca data:", error);

        throw new Error("Gagal membaca penyimpanan data.");
    }
}

// Menyimpan data ke localStorage
function saveToStorage(data) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(data)
        );

    } catch (error) {
        console.error("Gagal menyimpan data:", error);

        throw new Error("Gagal menyimpan data ke penyimpanan.");
    }
}

// Inisialisasi data
let visitors = loadFromStorage();

// Mengambil seluruh pengunjung
export function getAllVisitors() {
    return [...visitors];
}

// Mengambil pengunjung berdasarkan ID
export function getVisitorById(id) {
    return visitors.find(
        (visitor) => visitor.id === Number(id)
    ) || null;
}

// Menambahkan pengunjung
export function addVisitor(visitorData) {
    const newVisitor = {
        id: Date.now(),
        ...visitorData
    };

    const updatedVisitors = [
        ...visitors,
        newVisitor
    ];

    saveToStorage(updatedVisitors);

    visitors = updatedVisitors;

    return newVisitor;
}

// Memperbarui pengunjung
export function updateVisitor(id, updatedData) {
    const index = visitors.findIndex(
        (visitor) => visitor.id === Number(id)
    );

    if (index === -1) {
        return null;
    }

    const updatedVisitor = {
        ...visitors[index],
        ...updatedData,
        id: visitors[index].id
    };

    const updatedVisitors = [...visitors];

    updatedVisitors[index] = updatedVisitor;

    saveToStorage(updatedVisitors);

    visitors = updatedVisitors;

    return updatedVisitor;
}

// Menghapus pengunjung
export function deleteVisitor(id) {
    const visitor = getVisitorById(id);

    if (!visitor) {
        return null;
    }

    const updatedVisitors = visitors.filter(
        (item) => item.id !== Number(id)
    );

    saveToStorage(updatedVisitors);

    visitors = updatedVisitors;

    return visitor;
}
