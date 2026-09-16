const express = require('express');
const mysql = require('mysql2/promise');
const client = require('prom-client');
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics();
const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code']
});
const app = express();
const PORT = process.env.PORT || 3000;

const pool = mysql.createPool({
  host: 'mysql',
  user: 'root',
  password: 'root',
  database: 'autoops'
});

async function logIncident(type, cause, action, result) {
  await pool.execute(
    'INSERT INTO incidents (type, cause, action, result) VALUES (?, ?, ?, ?)',
    [type, cause, action, result]
  );
}

app.get('/', (req, res) => {
  res.send('Autoops is running!');
});

app.get('/health', async (req, res) => {
  res.status(200).json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Autoops listening on port ${PORT}`);
});
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});