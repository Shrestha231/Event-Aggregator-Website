const Event = require("../models/Event");

// CREATE EVENT (Organizer)
exports.createEvent = async (req, res) => {
  const { title, description, date, venue, category, maxParticipants } = req.body;

  const event = new Event({
    title,
    description,
    date,
    venue,
    category,
    maxParticipants,
    organizer: req.user.id   // from token
  });

  await event.save();

  res.json({ message: "Event created, waiting for admin approval" });
};

// GET APPROVED EVENTS (Students)
exports.getEvents = async (req, res) => {
  const events = await Event.find({ status: "approved" });

  const result = [];

  for (let event of events) {
    const count = await Registration.countDocuments({
      event: event._id
    });

    result.push({
      ...event._doc,
      registeredUsers: count
    });
  }

  res.json(result);
};