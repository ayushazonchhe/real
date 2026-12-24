const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("welcome");
});
app.get("/about", (req, res) => {
  res.send("About my first server");
});
app.get("/contact", (req, res) => {
  res.send("Contact us");
});
app.listen(4000, () => {
  console.log("Server is running on port 4000");
});