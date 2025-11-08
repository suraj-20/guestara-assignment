const mongoose = require("mongoose");

const SubCategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
    },
    description: {
      type: String,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    taxApplicability: {
      type: Boolean,
    }, // default will be set at creation if undefined
    tax: {
      type: Number,
    }, // default will be set at creation if undefined
    taxType: {
      type: String,
      enum: ["percentage", "flat", "none"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SubCategory", SubCategorySchema);
