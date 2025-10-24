import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    maxlength: 30,
  },
  email: {
    type: String,
    required: true,
  },
  msg: {
    type: String,
    maxlength: 60,
  },
});

// Create and export model
const ClientModel = mongoose.model("Client", clientSchema);
export default ClientModel;
