const express = require("express");
const { auth } = require("../middleware/auth");
const User = require("../models/User");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  try {
    res.json({ favorites: req.user.favorites });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/add", auth, async (req, res) => {
  try {
    const { calculatorId } = req.body;
    if (!req.user.favorites.includes(calculatorId)) {
      req.user.favorites.push(calculatorId);
      await req.user.save();
    }
    res.json({ favorites: req.user.favorites });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/remove", auth, async (req, res) => {
  try {
    const { calculatorId } = req.body;
    req.user.favorites = req.user.favorites.filter((f) => f !== calculatorId);
    await req.user.save();
    res.json({ favorites: req.user.favorites });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
