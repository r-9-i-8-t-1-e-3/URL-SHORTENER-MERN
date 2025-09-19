const express = require('express');
const router = express.Router();
const { customAlphabet } = require('nanoid');
const Url = require('../models/Url');

const nanoid = customAlphabet('0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', 7);

// POST /api/shorten
router.post('/shorten', async (req, res) => {
  try {
    const { longUrl } = req.body;
    if (!longUrl) return res.status(400).json({ error: 'Missing longUrl' });

    let existing = await Url.findOne({ longUrl });
    if (existing) {
      return res.json({ shortCode: existing.shortCode });
    }

    let code;
    let found = true;
    while (found) {
      code = nanoid();
      found = await Url.findOne({ shortCode: code });
    }

    const newUrl = new Url({ longUrl, shortCode: code });
    await newUrl.save();

    res.json({ shortCode: code });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;