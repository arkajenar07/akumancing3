
import {
    getAllVisitors,
    getVisitorById,
    addVisitor,
    updateVisitor,
    deleteVisitor
} from "./state.js";

function delay(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

function createResponse(status, data, message) {
    return {
        status,
        success: status >= 200 && status < 300,
        message,
        data
    };
}

// Simulasi request API
async function simulateRequest(operation, duration = 1000) {
    await delay(duration);

    try {
        const data = operation();

        if (data === null) {
            return createResponse(
                404,
                null,
                "Data tidak ditemukan."
            );
        }

        return createResponse(
            200,
            data,
            "Request berhasil."
        );

    } catch (error) {
        return createResponse(
            500,
            null,
            error.message
        );
    }
}

// GET: Mengambil seluruh pengunjung
export async function getAllVisitorsAsync() {
    return simulateRequest(
        () => getAllVisitors(),
        1000
    );
}

export async function getVisitorByIdAsync(id) {
    return simulateRequest(
        () => getVisitorById(id),
        500
    );
}

export async function addVisitorAsync(visitorData) {
    return simulateRequest(
        () => addVisitor(visitorData),
        1000
    );
}

export async function updateVisitorAsync(id, updatedData) {
    return simulateRequest(
        () => updateVisitor(id, updatedData),
        1000
    );
}

export async function deleteVisitorAsync(id) {
    return simulateRequest(
        () => deleteVisitor(id),
        1000
    );
}

export async function simulateAsyncError() {
    await delay(500);

    throw new Error(
        "Simulasi kegagalan komunikasi dengan server."
    );
}
