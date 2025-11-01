import express from "express";
import User from "../models/user.js";
import Team from "../models/team.js";

const router = express.Router();

// POST /api/connect
router.post("/", async (req, res) => {
  try {
    const { userId, teamId } = req.body;

    // Find both documents
    const user = await User.findById(userId);
    const team = await Team.findById(teamId);

    if (!user || !team) {
      return res.status(404).json({ message: "User or Team not found" });
    }

    // Ensure arrays exist
    user.connectedTeams = user.connectedTeams || [];
    team.connections = team.connections || [];

    // Avoid duplicates
    if (user.connectedTeams.includes(teamId)) {
      return res.status(400).json({ message: "Already connected" });
    }

    // Add connections both ways
    user.connectedTeams.push(teamId);
    team.connections.push(userId);

    await user.save();
    await team.save();

    res.status(200).json({ message: "Connection successful!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
