const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    service: 'lab1-paas-service',
    status: 'ok',
    message: 'Hello from Render PaaS!',
    timestamp: new Date().toISOString(),
    endpoint: '/'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
