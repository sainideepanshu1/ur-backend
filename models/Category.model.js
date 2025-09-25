import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      trim: true,
      unique: true,
    },
    slug: {
      type: String,
      required: [true, "Category slug is required"],
      trim: true,
      unique: true,
    },

    description: {
      type: String,
    },
    image: {
      type: String,
    },
    amountInOneCubicMeter: {
      type: Number,
      default: 0,
    },
    isDeleted: {
      type: Boolean,
      default: false, // soft delete
    },
    status: {
      type: Boolean,
      default: true, // active/inactive
    },
    orderBy: {
      type: Number,
      default: 0,
    },
    subCollections: [
      {
        name: { type: String, required: true },
        slug: { type: String, required: true },
      },
    ],

    section: { type: String, default: "all" },
  },
  { timestamps: true }
);

export default mongoose.model("Category", categorySchema);
