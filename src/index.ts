import { buildApp } from './app';
const app = buildApp();
const PORT = parseInt(process.env.PORT || '3000', 10);
app.listen({ port: PORT }, (err) => {
  if (err) { console.error(err); process.exit(1); }
  console.log(`Server running at http://localhost:${PORT}`);
});