import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
  teamName: String,
  description: String,
  techStack: [String],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  connections: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
});

export default mongoose.model("Team", teamSchema);
