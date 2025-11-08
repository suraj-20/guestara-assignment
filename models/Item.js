const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true, 
      trim: true 
    },
    image: { 
      type: String 
    },
    description: { 
      type: String 
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    subCategory: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "SubCategory" 
    }, // optional
    taxApplicability: { 
      type: Boolean, 
      default: false 
    },
    tax: { 
      type: Number, 
      default: 0 
    },
    baseAmount: { 
      type: Number, 
      required: true, 
      min: 0 
    },
    discount: { 
      type: Number, 
      default: 0, 
      min: 0 
    },
    totalAmount: { 
      type: Number, 
      required: true, 
      min: 0 
    },
  },
  { timestamps: true }
);

// pre-save: compute totalAmount = baseAmount - discount (and ensure non-negative)
ItemSchema.pre("validate", function (next) {
  if (this.baseAmount == null) return next(new Error("baseAmount is required"));
  if (this.discount == null) this.discount = 0;
  let total = Number(this.baseAmount) - Number(this.discount);
  if (total < 0) total = 0;
  this.totalAmount = total;
  next();
});

module.exports = mongoose.model("Item", ItemSchema);
