const express = require("express");
const router = express.Router();

const { registerEvent, myEvents, cancelRegistration } = require("../controllers/registrationController");

const auth = require("../middleware/authMiddleware");

// student registers
router.post("/register/:eventId", auth, registerEvent);

// student views their events
router.get("/my-events", auth, myEvents);

router.delete("/cancel/:eventId", auth, cancelRegistration);

module.exports = router;