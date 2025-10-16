// server.js
const express = require("express");
const app = express();
const PORT = 5000;

app.use(express.json());

// Import routes
const bookRoutes = require("./routes/books");
const userRoutes = require("./routes/users");

// Use routes
app.use("/api/books", bookRoutes);
app.use("/api/users", userRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("📚 Welcome to the School Library API!");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
