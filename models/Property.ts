import mongoose from "mongoose";

const PropertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    price: String,
    location: String,
    type: String,
    bhk: String,
    area: String,
    status: String,
    image: String,
  },
  { timestamps: true }
);

export default mongoose.models.Property ||
  mongoose.model("Property", PropertySchema);