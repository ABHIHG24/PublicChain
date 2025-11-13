require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Mount routes
const authRoutes = require("./routes/authRoutes");
app.use("/api", authRoutes);

app.get("/", (req, res) => res.send("Node.js server is running 🚀"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
