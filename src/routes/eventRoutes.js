const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/auth");

const {
  createEvent,
  getEvent,
  registerForEvent,
  cancelRegistration,
  listUpcomingEvents,
  getEventStats,
} = require("../controllers/eventController");

router.post("/", authenticate, createEvent);
router.get("/upcoming/list", listUpcomingEvents); 
router.get("/:id/stats", getEventStats);           
router.get("/:id", getEvent);
router.post("/:id/register", authenticate, registerForEvent);
router.delete("/:id/cancel", authenticate, cancelRegistration);


module.exports = router;
