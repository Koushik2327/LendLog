const express = require("express");

const {
    addItem,
    getItems,
    updateItem,
    deleteItem
} = require("../controllers/itemController");

const router = express.Router();

// CREATE - Add a new item
router.post("/", addItem);

// READ - Get all items
router.get("/", getItems);

// UPDATE - Update an existing item
router.put("/:id", updateItem);

// DELETE - Delete an existing item
router.delete("/:id", deleteItem);

module.exports = router;