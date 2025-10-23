const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('<h1>Hello from Render!</h1><p>Current time: ' + new Date().toLocaleString() + '</p>');
});

app.get('/api/data', (req, res) => {
  res.json({ message: 'This is dynamic data', timestamp: Date.now() });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});