const express = require('express');
const path    = require('path');
const fs      = require('fs');

const app  = express();
const PORT = process.env.PORT || 3000;

// Serve static frontend
app.use(express.static(path.join(__dirname, 'public')));

// API: lookup a PIN in both datasets
app.get('/api/pin/:pin', (req, res) => {
  const pin14 = req.params.pin.replace(/[-\s]/g, '');
  if (!/^\d{14}$/.test(pin14)) {
    return res.status(400).json({ error: 'Invalid PIN format' });
  }

  try {
    const nt   = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'nt.json'),   'utf8'));
    const ptab = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'ptab.json'), 'utf8'));

    res.json({
      pin:  pin14,
      nt:   nt[pin14]   || null,
      ptab: ptab[pin14] || null
    });
  } catch (err) {
    res.status(500).json({ error: 'Data load error: ' + err.message });
  }
});

// Health check for Railway
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log('PTAB Equity Grid running on port ' + PORT);
});
