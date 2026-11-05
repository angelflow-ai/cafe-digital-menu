import mongoose from "mongoose";

const wastageSchema = new mongoose.Schema(
  {
    outletId: {
      type: String,
      default: ""
    },
    itemType: {
      type: String,
      enum: ["inventory", "menu_item"],
      default: "inventory"
    },
    itemName: {
      type: String,
      required: true,
      trim: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 0
    },
    unit: {
      type: String,
      default: "pcs",
      trim: true
    },
    costPerUnit: {
      type: Number,
      default: 0,
      min: 0
    },
    totalCostLoss: {
      type: Number,
      default: 0,
      min: 0
    },
    reason: {
      type: String,
      default: "",
      trim: true
    },
    date: {
      type: Date,
      default: Date.now
    },
    loggedBy: {
      type: String,
      default: "Owner",
      trim: true
    }
  },
  {
    timestamps: true
  }
);

wastageSchema.index({ outletId: 1, date: -1 });

// Ensure totalCostLoss is calculated before saving if missing
wastageSchema.pre("save", function (next) {
  if (this.totalCostLoss == null || this.isModified("quantity") || this.isModified("costPerUnit")) {
    this.totalCostLoss = Math.round((Number(this.quantity) || 0) * (Number(this.costPerUnit) || 0) * 100) / 100;
  }
  next();
});

export const Wastage = mongoose.models.Wastage || mongoose.model("Wastage", wastageSchema);
export default Wastage;
