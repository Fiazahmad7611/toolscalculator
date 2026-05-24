const express = require("express");
const Analytics = require("../models/Analytics");
const { adminAuth } = require("../middleware/auth");

const router = express.Router();

router.post("/track", async (req, res) => {
  try {
    const { calculatorId, calculatorName, action } = req.body;
    await Analytics.create({
      calculatorId,
      calculatorName,
      action: action || "view",
      ip: req.ip,
      userAgent: req.headers["user-agent"],
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/stats", adminAuth, async (req, res) => {
  try {
    const totalViews = await Analytics.countDocuments({ action: "view" });
    const totalCalculations = await Analytics.countDocuments({ action: "calculate" });
    const popular = await Analytics.aggregate([
      { $group: { _id: "$calculatorName", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);
    const dailyActive = await Analytics.aggregate([
      { $match: { createdAt: { $gte: new Date(Date.now() - 86400000) } } },
      { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, count: { $sum: 1 } } },
    ]);
    res.json({ totalViews, totalCalculations, popular, dailyActive });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
