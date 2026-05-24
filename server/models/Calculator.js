const mongoose = require("mongoose");

const calculatorSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    icon: { type: String, default: "📐" },
    slug: { type: String, required: true, unique: true },
    path: { type: String, required: true },
    popularity: { type: Number, default: 0 },
    trending: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },
    seo: {
      title: String,
      description: String,
      keywords: [String],
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Calculator", calculatorSchema);
