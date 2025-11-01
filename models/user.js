import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  connectedTeams: [{ type: mongoose.Schema.Types.ObjectId, ref: "Team" }]
});

export default mongoose.model("User", userSchema);
