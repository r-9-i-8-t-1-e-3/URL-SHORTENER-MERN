require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Url = require('./models/Url');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', require('./routes/shortener'));
app.use('/api/admin', require('./routes/admin'));

app.get('/:shortcode', async (req, res) => {
  try {
    const { shortcode } = req.params;
    const urlEntry = await Url.findOne({ shortCode: shortcode });
    if (!urlEntry) return res.status(404).send('Not found');

    urlEntry.visitCount = (urlEntry.visitCount || 0) + 1;
    await urlEntry.save();

    let long = urlEntry.longUrl;
    if (!/^https?:\/\//i.test(long)) long = 'http://' + long;

    res.redirect(long);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.error('Mongo connect error', err));