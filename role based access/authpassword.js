const express = require("express");
const bcrypt = require("bcrypt");
const { queryDatabase } = require("./db");

const router = express.Router();

// SIGNUP
router.post("/signup", async (req, res) => {
  const { username, password,role } = req.body;

  if (!username || !password || !role) {
    return res.status(400).json({
      message: "All fields required",
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    await queryDatabase(
      "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
      [username, hashedPassword,role],
    );

    res.status(201).json({
      message: "Signup successful",
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  const { username, password ,role} = req.body;

  try {
    const results = await queryDatabase(
      "SELECT * FROM users WHERE username=?",
      [username],
    );

    if (results.length === 0) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    const user = results[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    if (user.role !== role) {
      return res.status(403).json({
        message: "Wrong role selected",
      });
    }

    res.json({
      message: "Login successful",
      role: user.role
    });
  }
  catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;
