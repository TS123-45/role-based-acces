const express = require("express");
const { queryDatabase } = require("./db");
const adminOnly = require("./mw");

const router = express.Router();

router.post("/posting", adminOnly, async (req, res) => {
  const { name, age, city } = req.body;
  try {
    await queryDatabase(
      "INSERT INTO viewtable (name, age, city) VALUES (?, ?, ?)",
      [name, age, city],
    );
    res.json({ message: "Data inserted successfully" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error inserting data", error: err.message });
  }
});

router.get("/viewing", async (req, res) => {
  try {
    const results = await queryDatabase("SELECT * FROM viewtable");
    res.json(results);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error retrieving data", error: err.message });
  }
});

router.put("/updating/:id", adminOnly, async (req, res) => {
  const { name, age, city } = req.body;
  try {
    await queryDatabase(
      "UPDATE viewtable SET name=?, age=?, city=? WHERE id=?",
      [name, age, city, req.params.id],
    );
    res.json({ message: "Data updated successfully" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error updating data", error: err.message });
  }
});

router.delete("/deleting/:id", adminOnly, async (req, res) => {
  try {
    const deleteQuery = "DELETE FROM viewtable WHERE id = ?";
    await queryDatabase(deleteQuery, [req.params.id]);
    res.json({ message: "Data deleted successfully" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error deleting data", error: err.message });
  }
});

module.exports = router;