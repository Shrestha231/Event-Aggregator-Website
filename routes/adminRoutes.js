const express = require("express");
const router = express.Router();
const { approveUser, approveEvent } = require("../controllers/adminController");

const auth = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");

router.put("/approve/:userId", auth, checkRole("admin"), approveUser);
router.put("/approve-event/:eventId", auth, checkRole("admin"), approveEvent);

module.exports = router;