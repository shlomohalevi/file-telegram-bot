// Load environment variables
require('dotenv').config();

const express = require('express');
const cors = require('cors');

require('./bot');

const fs = require('fs');
const path = require('path');

// Initialize app
const app = express();

app.use(express.json());
app.use(cors());


// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Endpoint to get list of files (metadata)
app.get('/api/files', (req, res) => {
  const metaPath = path.join(__dirname, '../uploadsMetaData/files.json');

  if (!fs.existsSync(metaPath)) {
    return res.json([]); // if file not found, return empty list
  }

  const rawData = fs.readFileSync(metaPath, 'utf8') || '[]';
  const data = JSON.parse(rawData);
  res.json(data);
});

// Health check (for testing server is alive)
app.get('/health', (req, res) => res.send('OK'));

// Start server
const PORT = process.env.PORT || 3010;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
