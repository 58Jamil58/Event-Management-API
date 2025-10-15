const Event = require("../models/Event");

const createEvent = async (req, res) => {
  try {
    const { title, date, location, capacity } = req.body;
    const userId = req.user.id;

    if (!capacity || capacity < 1 || capacity > 1000) {
      return res.status(400).json({ message: "Capacity must be between 1 and 1000" });
    }
    const event = new Event({
      title,
      date,
      location,
      capacity,
      createdBy: userId,
    });
    const savedEvent = await event.save();
    res.status(201).json({ eventId: savedEvent._id });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: error.message });
  }
};

const getEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("registrations", "username email");
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    res.status(200).json(event);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: error.message });
  }
};

const registerForEvent = async (req, res) => {
  try {
    const userId = req.user.id;
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (new Date(event.date) < new Date()) {
      return res.status(400).json({ message: "Cannot register for past events" });
    }

    if (event.registrations.includes(userId)) {
      return res.status(400).json({ message: "User already registered" });
    }

    if (event.registrations.length >= event.capacity) {
      return res.status(400).json({ message: "Event is full" });
    }

    event.registrations.push(userId);
    await event.save();

    res.status(200).json({ message: "Registration successful" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: error.message });
  }
};

const cancelRegistration = async (req, res) => {
  try {
    const userId = req.user.id;
    const event = await Event.findById(req.params.id);

    if (!event) return res.status(404).json({ message: "Event not found" });

    const index = event.registrations.indexOf(userId);
    if (index === -1) {
      return res.status(400).json({ message: "User is not registered for this event" });
    }

    event.registrations.splice(index, 1);
    await event.save();

    res.status(200).json({ message: "Registration cancelled" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: error.message });
  }
};

const listUpcomingEvents = async (req, res) => {
  try {
    db.events.find({}, { date: 1 })
    res.status(200).json(events);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: error.message });
  }
};

const getEventStats = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) return res.status(404).json({ message: "Event not found" });

    const totalRegistrations = event.registrations.length;
    const remainingCapacity = event.capacity - totalRegistrations;
    const percentageUsed = ((totalRegistrations / event.capacity) * 100).toFixed(2);

    res.status(200).json({
      totalRegistrations,
      remainingCapacity,
      percentageUsed: `${percentageUsed}%`,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createEvent,
  getEvent,
  registerForEvent,
  cancelRegistration,
  listUpcomingEvents,
  getEventStats,
};
