import mongoose from "mongoose";

const providerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialization: { type: String },
  phone: { type: String, required: true },
  location: { type: String },
  available: { type: Boolean, default: true },
}, { timestamps: true });

const Provider = mongoose.model("Provider", providerSchema);
export default Provider;
