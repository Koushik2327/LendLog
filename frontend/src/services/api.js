const API_URL = "/api/items";

// READ
export async function getItems() {
    const response = await fetch(API_URL);
    return handleResponse(response);
}

// CREATE
export async function addItem(item) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(item)
    });

    return handleResponse(response);
}

// UPDATE
export async function updateItem(id, item) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(item)
    });

    return handleResponse(response);
}

// DELETE
export async function deleteItem(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    return handleResponse(response);
}

// Handle API responses
async function handleResponse(response) {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
}