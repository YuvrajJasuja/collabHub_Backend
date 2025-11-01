import express from "express";
import Team from "/models/Team.js";
import User from "/models/User.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Dummy route to create team
router.post("/create", async (req, res) => {
  try {
    const { teamName, description, techStack } = req.body;
    const team = new Team({ teamName, description, techStack });
    await team.save();
    res.json({ message: "Team created", team });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Connect to team
router.post("/:id/connect", authMiddleware, async (req, res) => {
  try {
    const teamId = req.params.id;
    const userId = req.userId;

    const team = await Team.findById(teamId);
    if (!team) return res.status(404).json({ message: "Team not found" });

    let user = await User.findById(userId);
    if (!user) {
      // create dummy user automatically
      user = new User({ _id: userId, name: "Dummy User", email: "dummy@email.com" });
      await user.save();
    }

    if (team.connections.includes(userId)) {
      return res.json({ message: "Already connected" });
    }

    team.connections.push(userId);
    user.connectedTeams.push(teamId);

    await team.save();
    await user.save();

    res.json({ message: "Connected successfully", team, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
