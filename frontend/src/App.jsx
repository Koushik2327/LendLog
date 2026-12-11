import { useState, useEffect, useCallback } from "react";

// Components
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";
import SearchFilter from "./components/SearchFilter";
import Footer from "./components/Footer";

// API Services
import {
    getItems,
    addItem,
    updateItem,
    deleteItem
} from "./services/api";

import "./App.css";

function App() {

    // Application States
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Form States
    const [showForm, setShowForm] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [busy, setBusy] = useState(false);

    // Search and Filter States
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");


    // Retrieve items and update state when the request finishes.
    const loadItems = useCallback(() => {
        return getItems()
            .then(data => setItems(data))
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    // The initial state already shows the loading message.
    useEffect(() => {
        loadItems();
    }, [loadItems]);

    async function reloadItems() {
        setLoading(true);
        setError("");
        await loadItems();
    }


    // Open Add Item Form
    function handleAdd() {

        setEditingItem(null);
        setShowForm(true);
        setSuccess("");
    }


    // Open Edit Item Form
    function handleEdit(item) {

        setEditingItem(item);
        setShowForm(true);
        setSuccess("");
    }


    // Close Form
    function handleCloseForm() {

        setShowForm(false);
        setEditingItem(null);
    }


    // CREATE and UPDATE
    async function handleSave(formData) {

        setError("");
        setSuccess("");

        if (editingItem) {

            await updateItem(editingItem._id, formData);

            setSuccess("Item updated successfully");

        } else {

            await addItem(formData);

            setSuccess("Item added successfully");
        }

        handleCloseForm();

        await reloadItems();
    }


    // DELETE - Remove an item
    async function handleDelete(id) {

        const confirmed = window.confirm(
            "Are you sure you want to delete this item?"
        );

        if (!confirmed) {
            return;
        }

        try {

            setBusy(true);
            setError("");
            setSuccess("");

            await deleteItem(id);

            setSuccess("Item deleted successfully");

            await reloadItems();

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);
        }
    }


    // UPDATE - Mark item as returned
    async function handleReturn(item) {

        try {

            setBusy(true);
            setError("");
            setSuccess("");

            const updatedItem = {
                ...item,
                status: "Returned"
            };

            await updateItem(item._id, updatedItem);

            setSuccess("Item marked as returned");

            await reloadItems();

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);
        }
    }


    // Calculate current item status
    function getStatus(item) {

        if (item.status === "Returned") {
            return "Returned";
        }

        const now = new Date();

        const today =
            now.getFullYear() + "-" +
            String(now.getMonth() + 1).padStart(2, "0") + "-" +
            String(now.getDate()).padStart(2, "0");

        if (item.returnDate < today) {
            return "Overdue";
        }

        return "Borrowed";
    }


    // Search and Filter Items
    const filteredItems = items.filter(item => {

        const searchText = search.trim().toLowerCase();

        const matchesSearch =
            item.itemName.toLowerCase().includes(searchText) ||
            item.borrowerName.toLowerCase().includes(searchText);

        const matchesStatus =
            statusFilter === "All" ||
            getStatus(item) === statusFilter;

        return matchesSearch && matchesStatus;
    });


    // User Interface
    return (
        <>
            {/* Navbar */}

            <Navbar />


            {/* Main Container */}

            <main className="main-container">

                {/* Page Header */}

                <div className="page-header">

                    <div className="page-heading">

                        <p className="eyebrow">
                            YOUR PERSONAL INVENTORY
                        </p>

                        <h1>Borrowed Items</h1>

                        <p>
                            Keep track of what you lend,
                            who borrowed it and when it's due.
                        </p>

                    </div>

                    <button
                        className="primary-btn"
                        onClick={handleAdd}
                        disabled={busy || loading}
                    >
                        + Add Item
                    </button>

                </div>


                {/* Success Message */}

                {success && (
                    <p className="success-message">
                        {success}
                    </p>
                )}


                {/* Error Message */}

                {error && (
                    <p className="error-message">
                        {error}
                    </p>
                )}


                {/* Loading and Dashboard */}

                {loading ? (

                    <p className="loading-message">
                        Loading items...
                    </p>

                ) : (

                    <>

                        {/* Dashboard Statistics */}

                        <Dashboard items={items} />


                        {/* Search and Filter */}

                        <SearchFilter
                            search={search}
                            setSearch={setSearch}
                            statusFilter={statusFilter}
                            setStatusFilter={setStatusFilter}
                        />


                        {/* Items Table */}

                        <ItemList
                            items={filteredItems}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            onReturn={handleReturn}
                            busy={busy}
                        />

                    </>

                )}


                {/* Add and Edit Form */}

                {showForm && (

                    <ItemForm
                        key={editingItem?._id || "new"}
                        editingItem={editingItem}
                        onSave={handleSave}
                        onCancel={handleCloseForm}
                    />

                )}

            </main>


            {/* Footer */}

            <Footer />

        </>
    );
}

export default App;