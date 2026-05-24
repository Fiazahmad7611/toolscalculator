const express = require("express");
const Calculator = require("../models/Calculator");
const Analytics = require("../models/Analytics");
const { adminAuth } = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { category, search, trending, featured } = req.query;
    const query = { isActive: true };
    if (category) query.category = category;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }
    if (trending === "true") query.trending = true;
    if (featured === "true") query.featured = true;
    const calculators = await Calculator.find(query).sort({ popularity: -1 });
    res.json(calculators);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const calculator = await Calculator.findOne({ slug: req.params.slug, isActive: true });
    if (!calculator) return res.status(404).json({ message: "Calculator not found" });
    await Calculator.findByIdAndUpdate(calculator._id, { $inc: { popularity: 1 } });
    await Analytics.create({ calculatorId: calculator._id, calculatorName: calculator.title, action: "view" });
    res.json(calculator);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/", adminAuth, async (req, res) => {
  try {
    const calculator = await Calculator.create(req.body);
    res.status(201).json(calculator);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.put("/:id", adminAuth, async (req, res) => {
  try {
    const calculator = await Calculator.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!calculator) return res.status(404).json({ message: "Calculator not found" });
    res.json(calculator);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/:id", adminAuth, async (req, res) => {
  try {
    await Calculator.findByIdAndDelete(req.params.id);
    res.json({ message: "Calculator deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
