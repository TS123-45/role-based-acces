const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const authRouter = require("./authpassword.js");
const apiRoutes = require("./api.js");
const { router: dbRouter } = require("./db.js");

require("dotenv").config();

const app = express();

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/db", dbRouter);
app.use(authRouter);
app.use("/crudapi", apiRoutes);

app.get("/signup", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "signup.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

app.get("/home", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "home.html"));
});

app.get(/^\/create(?:\.html)?$/, (req, res) => {
  res.sendFile(path.join(__dirname, "public", "create.html"));
});

app.get(/^\/read(?:\.html)?$/, (req, res) => {
  res.sendFile(path.join(__dirname, "public", "read.html"));
});

app.get(/^\/update(?:\.html)?$/, (req, res) => {
  res.sendFile(path.join(__dirname, "public", "update.html"));
});

app.get(/^\/delete(?:\.html)?$/, (req, res) => {
  res.sendFile(path.join(__dirname, "public", "delete.html"));
});

app.get("/logout",(req, res) => {
  res.sendFile(path.join(__dirname, "public", "logout.html"));
});

/* app.get(/^.*$/, (req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public", "404.html"));
}); */

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
