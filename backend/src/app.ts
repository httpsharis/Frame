import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import omdbRoutes from './omdb/omdbRoutes';
import watchlistRoutes from './watchlist/watchlistRoutes'; 
import dashboardRoutes from './dashboard/dashboardRoutes'

const app: Express = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'success', message: 'Frame backend is alive!' });
});

// Mount Feature Routes
app.use('/api/omdb', omdbRoutes);
app.use('/api/watchlist', watchlistRoutes);
app.use('/api/dashboard', dashboardRoutes);

export default app;