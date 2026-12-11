const express = require("express");

const { connectDB } = require("./config/db");

const itemRoutes = require("./routes/itemRoutes");

const app = express();

const PORT = 5000;

app.use(express.json());

app.use("/api/items", itemRoutes);

app.get("/", (req, res) => {
    res.send("LendLog Backend is Running");
});

async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log("Server running on port " + PORT);
        });

    } catch (error) {
        console.error("Startup failed:", error.message);
        process.exit(1);
    }
}

startServer();