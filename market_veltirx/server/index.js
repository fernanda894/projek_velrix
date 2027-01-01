import app from './app.js';

const PORT = Number(process.env.PORT) || 4000;

app.listen(PORT, () => {
  console.log(`[Veltrix Market API] running on http://localhost:${PORT}/api`);
});
