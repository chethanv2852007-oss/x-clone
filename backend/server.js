const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/test", function (req, res) {
  res.json({ message: "Server is working" });
});

app.listen(3000, function () {
  console.log("Server running on port 3000");
});