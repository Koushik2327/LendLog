const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");

// Validate item details
function validateItem(item) {
    if (
        !item ||
        typeof item.itemName !== "string" ||
        !item.itemName.trim() ||
        typeof item.borrowerName !== "string" ||
        !item.borrowerName.trim()
    ) {
        return "Item name and borrower name are required";
    }

    if (!isValidDate(item.borrowedDate) ||
        !isValidDate(item.returnDate)) {
        return "Valid dates are required";
    }

    if (item.returnDate < item.borrowedDate) {
        return "Return date cannot be before borrowed date";
    }

    return null;
}

// Validate calendar date
function isValidDate(value) {
    if (typeof value !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const date = new Date(value);

    return !isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value;
}


// CREATE - Add a new item
async function addItem(req, res) {
    try {
        const item = req.body;

        const error = validateItem(item);

        if (error) {
            return res.status(400).json({
                message: error
            });
        }

        const newItem = {
            itemName: item.itemName.trim(),
            borrowerName: item.borrowerName.trim(),
            borrowedDate: item.borrowedDate,
            returnDate: item.returnDate,
            status: "Borrowed"
        };

        const db = getDB();

        const result = await db.collection("items")
            .insertOne(newItem);

        res.status(201).json({
            message: "Item added successfully",
            id: result.insertedId
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to add item"
        });
    }
}


// READ - Retrieve all items
async function getItems(req, res) {
    try {
        const db = getDB();

        const items = await db.collection("items")
            .find()
            .toArray();

        res.status(200).json(items);

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to retrieve items"
        });
    }
}


// UPDATE - Update an existing item
async function updateItem(req, res) {
    try {
        const id = req.params.id;
        const item = req.body;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid item ID"
            });
        }

        const error = validateItem(item);

        if (error) {
            return res.status(400).json({
                message: error
            });
        }

        if (item.status !== "Borrowed" &&
            item.status !== "Returned") {

            return res.status(400).json({
                message: "Invalid status"
            });
        }

        const updatedItem = {
            itemName: item.itemName.trim(),
            borrowerName: item.borrowerName.trim(),
            borrowedDate: item.borrowedDate,
            returnDate: item.returnDate,
            status: item.status
        };

        const db = getDB();

        const result = await db.collection("items")
            .updateOne(
                { _id: new ObjectId(id) },
                { $set: updatedItem }
            );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.status(200).json({
            message: "Item updated successfully"
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to update item"
        });
    }
}


// DELETE - Delete an existing item
async function deleteItem(req, res) {
    try {
        const id = req.params.id;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid item ID"
            });
        }

        const db = getDB();

        const result = await db.collection("items")
            .deleteOne({
                _id: new ObjectId(id)
            });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.status(200).json({
            message: "Item deleted successfully"
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to delete item"
        });
    }
}


// Export controller functions
module.exports = {
    addItem,
    getItems,
    updateItem,
    deleteItem
};