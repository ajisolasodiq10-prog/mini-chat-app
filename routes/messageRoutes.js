const express = require("express");
const router = express.Router();

const Message = require("../models/Message");


// GET all messages
router.get("/", async (req, res) => {
  try {

    const messages = await Message.find();

    res.json(messages);

  } catch (error) {

    res.status(500).json({ error: "Failed to fetch messages" });

  }
});


// POST new message
router.post("/", async (req, res) => {
  try {

    const newMessage = new Message({
      text: req.body.text
    });

    await newMessage.save();

    const messages = await Message.find();

    res.json(messages);

  } catch (error) {

    res.status(500).json({ error: "Failed to save message" });

  }
});

module.exports = router;