import express, { Request, Response } from 'express';
import path from 'path';

const app = express();
const PORT: number = parseInt(process.env.PORT || '3000', 10);

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, '..', 'public')));

// Main route
app.get('/', (_req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Resume server running at http://localhost:${PORT}`);
});
