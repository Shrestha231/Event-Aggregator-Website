const Registration = require("../models/Registration");
const Event = require("../models/Event");

// REGISTER FOR EVENT
exports.registerEvent = async (req, res) => {
  const userId = req.user.id;
  const { eventId } = req.params;

  // check event exists
  const event = await Event.findById(eventId);

  if (!event)
    return res.status(404).json({ message: "Event not found" });


 // 🔥 COUNT current registrations
  const count = await Registration.countDocuments({ event: eventId });

  if (count >= event.maxParticipants) {
    return res.status(400).json({ message: "Event is full" });
  }


  // check already registered
  const already = await Registration.findOne({
    user: userId,
    event: eventId
  });



  if (already)
    return res.status(400).json({ message: "Already registered" });

  // save
  const registration = new Registration({
    user: userId,
    event: eventId
  });

  await registration.save();

  res.json({ message: "Registered successfully" });
};

// GET MY EVENTS
exports.myEvents = async (req, res) => {
  const userId = req.user.id;

  const events = await Registration.find({ user: userId })
    .populate("event");

  res.json(events);
};

exports.cancelRegistration = async (req, res) => {
  const userId = req.user.id;
  const { eventId } = req.params;

  const registration = await Registration.findOneAndDelete({
    user: userId,
    event: eventId
  });

  if (!registration)
    return res.status(404).json({ message: "Not registered" });

  res.json({ message: "Registration cancelled" });
};