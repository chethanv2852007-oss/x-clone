const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/test", function (req, res) {
  res.json({ message: "Server is working" });
});
const users = [
  { handle: "admin", password: "admin123", name: "Admin Account", bio: "Admin account for testing purposes", following: ["user", "test"] },
  { handle: "user", password: "user123", name: "User Account", bio: "User account for testing purposes", following: ["admin"] },
  { handle: "test", password: "test123", name: "Test Account", bio: "Test account for testing purposes", following: ["admin"] }
];

const posts = [
  { id: 1, handle: "@admin", content: "This is the first post.", likes: 3, liked: false, bookmarked: false },
  { id: 2, handle: "@user", content: "Hello, world!", likes: 5, liked: false, bookmarked: false },
  { id: 3, handle: "@test", content: "Testing 1, 2, 3...", likes: 2, liked: false, bookmarked: false }
];

app.get("/api/posts/feed", function (req, res) {
  res.json(posts);
});
app.listen(3000, function () {
  console.log("Server running on port 3000");
});