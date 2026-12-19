import express from 'express';

const app = express();
const port = process.env.PORT || 8080;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'hospital', database: 'POSTGRESQL' });
});

app.get('/readiness', (req, res) => {
  res.json({ status: 'READY' });
});

app.listen(port, () => {
  console.log(`hospital running on port ${port}`);
});
