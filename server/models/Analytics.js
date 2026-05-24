const mongoose = require("mongoose");

const analyticsSchema = new mongoose.Schema(
  {
    calculatorId: { type: String, required: true },
    calculatorName: { type: String, required: true },
    action: { type: String, enum: ["view", "calculate", "share"], required: true },
    ip: { type: String },
    userAgent: { type: String },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

analyticsSchema.index({ calculatorId: 1, createdAt: -1 });

module.exports = mongoose.model("Analytics", analyticsSchema);
