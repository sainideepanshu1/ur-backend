import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String, // Only required for manual signup
    },
    googleId: {
      type: String, // Present if user signed in with Google
      unique: true,
      sparse: true, // Allows null but ensures uniqueness if present
    },
    avatar: {
      type: String, // Profile picture (Google or custom upload)
    },
    isVerified: {
      type: Boolean,
      default: false, // You can toggle true for Google signups if you trust Google
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
    lastLogin: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true } // createdAt & updatedAt
);

const User = mongoose.model("User", userSchema);

export default User;
