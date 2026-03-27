// controllers/adminController.js

const User = require("../models/User");
const Event = require("../models/Event");

exports.approveUser = async (req, res) => {
  const { userId } = req.params;

  await User.findByIdAndUpdate(userId, {
    status: "approved"
  });

  res.json({ message: "User approved successfully" });
};

exports.approveEvent = async (req, res) => {
  const { eventId } = req.params;

  await Event.findByIdAndUpdate(eventId, {
    status: "approved"
  });

  res.json({ message: "Event approved" });
};