const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/api/mygea/status', (req, res) => {
  res.json({ status: "NINO: All Systems Online CEO", model: "GEA v7.7", active: true });
});

app.post('/api/mygea/chat', (req, res) => {
  const { message } = req.body;
  res.json({ reply: `NINO: Received: ${message}` });
});

app.listen(PORT, () => {
  console.log(`GEA API running on port ${PORT}`);
});
