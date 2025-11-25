// backend/models/Order.js
import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    listing: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Listing",
      required: true,
    },
    status: {
      type: String,
      default: "Reserved", // or "Bought", "Cancelled" etc. later
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
