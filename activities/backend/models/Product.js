import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      lowercase: true,
    }, // e.g., "laptop-pro"
    description: {
      type: String,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    image: {
      type: String,
    },
    category: {
      type: String,
    },
    status: {
      type: String,
      enum: ["Active", "Inactive", "Draft"],
      default: "Active",
    },
    stock: {
      type: Number,
      default: 0,
      min: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  },
);

// PRE-SAVE MIDDLEWARE: Auto-generate slug from name
// This runs before saving a product to the database
productSchema.pre("save", function () {
  // Only generate slug if it doesn't exist and name exists
  if (this.isModified("name") && !this.slug) {
    // Convert name to lowercase, replace spaces with hyphens
    this.slug = this.name.toLowerCase().replace(/\s+/g, "-");
  }
});

export default mongoose.model("Product", productSchema);
