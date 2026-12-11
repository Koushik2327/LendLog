import { useState } from "react";

function ItemForm({ editingItem, onSave, onCancel }) {

    const [formData, setFormData] = useState({
        itemName: editingItem?.itemName || "",
        borrowerName: editingItem?.borrowerName || "",
        borrowedDate: editingItem?.borrowedDate || "",
        returnDate: editingItem?.returnDate || "",
        status: editingItem?.status || "Borrowed"
    });

    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");

        if (!formData.itemName.trim() ||
            !formData.borrowerName.trim()) {

            setError("Please enter all required fields");
            return;
        }

        if (formData.returnDate < formData.borrowedDate) {
            setError("Return date cannot be before borrowed date");
            return;
        }

        try {
            setSaving(true);
            await onSave(formData);

        } catch (error) {
            setError(error.message);

        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="modal-overlay">

            <div className="form-modal">

                <div className="form-heading">
                    <div>
                        <h2>
                            {editingItem ? "Edit Item" : "Add New Item"}
                        </h2>

                        <p>Enter the borrowed item details.</p>
                    </div>

                    <button
                        className="close-btn"
                        onClick={onCancel}
                        disabled={saving}
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label htmlFor="itemName">Item Name</label>

                        <input
                            id="itemName"
                            type="text"
                            name="itemName"
                            placeholder="Enter item name"
                            value={formData.itemName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="borrowerName">Borrower Name</label>

                        <input
                            id="borrowerName"
                            type="text"
                            name="borrowerName"
                            placeholder="Enter borrower name"
                            value={formData.borrowerName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-row">

                        <div className="form-group">
                            <label htmlFor="borrowedDate">Borrowed Date</label>

                            <input
                                id="borrowedDate"
                                type="date"
                                name="borrowedDate"
                                value={formData.borrowedDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="returnDate">Return Date</label>

                            <input
                                id="returnDate"
                                type="date"
                                name="returnDate"
                                value={formData.returnDate}
                                min={formData.borrowedDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    {editingItem && (
                        <div className="form-group">
                            <label htmlFor="status">Status</label>

                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="Borrowed">
                                    Borrowed
                                </option>

                                <option value="Returned">
                                    Returned
                                </option>
                            </select>
                        </div>
                    )}

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <div className="form-actions">

                        <button
                            type="button"
                            className="secondary-btn"
                            onClick={onCancel}
                            disabled={saving}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="primary-btn"
                            disabled={saving}
                        >
                            {saving
                                ? "Saving..."
                                : editingItem
                                    ? "Update Item"
                                    : "Add Item"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default ItemForm;