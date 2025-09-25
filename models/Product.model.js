import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
    },
    slug: {
      type: String,
      required: [true, "Product slug is required"],
      trim: true,
    },
    options: [
      {
        name: { type: String, required: true },
        values: [{ type: String, required: true }],
      },
    ],
    variants: [
      {
        optionValues: { type: Object }, // { Color: "Red", Gift Wrap: "Yes" }
        title: { type: String }, // e.g. "Red/Yes"
        price: { type: Number, min: 0 },
        stock: { type: Number, min: 0 },
        sku: { type: String },
        barcode: { type: String },
        weight: { type: Number, default: 0 },
        image: { type: String },
      },
    ],
    // price: {
    //   type: Number,
    //   required: [true, "Product price is required"],
    //   min: 0,
    // },
    // discountedPrice: {
    //   type: Number,
    //   required: [true, "Discounted price is required"],
    //   min: 0,
    // },

    categories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category", // refers to Category docs
        required: true,
      },
    ],

    // store subCollection ids (coming from Category.subCollections array)
    subCollections: [
      {
        type: mongoose.Schema.Types.ObjectId,
      },
    ],

    customization: {
      allowText: { type: Boolean, default: false },
      allowImage: { type: Boolean, default: false },
      allowColor: { type: Boolean, default: false },
      allowMaterial: { type: Boolean, default: false },
      allowFont: { type: Boolean, default: false },

      // extra inputs
      maxTextLength: { type: Number, default: 100 }, // e.g. "max 100 characters"
      maxImages: { type: Number, default: 1 }, // e.g. "max 3 images"
      fonts: [{ type: String }], // e.g. ["Arial", "Poppins"]
    },

    // stock: {
    //   type: Number,
    //   required: true,
    //   min: 0,
    // },

    rating: {
      average: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
      },
      count: {
        type: Number,
        default: 0,
      },
    },

    images: [
      {
        url: { type: String, required: true },
        isDefault: { type: Boolean, default: false },
      },
    ],

    // weight: {
    //   type: Number,
    //   default: 0,
    // },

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
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
