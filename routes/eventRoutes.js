const express = require("express");
const router = express.Router();

const { createEvent, getEvents } = require("../controllers/eventController");

const auth = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");

// Organizer creates event
router.post("/create", auth, checkRole("organizer"), createEvent);

// Students view events
router.get("/", getEvents);

module.exports = router;