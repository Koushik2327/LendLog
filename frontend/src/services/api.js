import axios from "axios";

const API_URL = "/api/items";

async function handleResponse(request) {
    try {
        const { data } = await request;
        if (!data || typeof data !== "object") {
            throw new Error("Unexpected response from the server");
        }
        return data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            throw new Error(error.response.data?.message || "Something went wrong", { cause: error });
        }
        throw error;
    }
}

export function getItems() {
    return handleResponse(axios.get(API_URL));
}

export function addItem(item) {
    return handleResponse(axios.post(API_URL, item));
}

export function updateItem(id, item) {
    return handleResponse(axios.put(`${API_URL}/${id}`, item));
}

export function deleteItem(id) {
    return handleResponse(axios.delete(`${API_URL}/${id}`));
}
