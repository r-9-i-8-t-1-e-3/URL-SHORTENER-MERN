const express = require('express');
const router = express.Router();
const Url = require('../models/Url');

function adminAuth(req, res, next) {
  const token = req.header('x-admin-token') || req.query.token;
  if (!token || token !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

router.get('/list', adminAuth, async (req, res) => {
  const urls = await Url.find().sort({ createdAt: -1 }).lean();
  res.json({ data: urls });
});

module.exports = router;