import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import * as dotenv from 'dotenv';
import * as cron from 'node-cron';

import { authRouter } from './routes/auth';
import { offersRouter } from './routes/offers';
import { providerRouter } from './routes/provider';
import { errorHandler } from './middleware/errorHandler';
import { updateExpiredOffers } from './services/offerService';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', authRouter);
app.use('/api/offers', offersRouter);
app.use('/api/provider', providerRouter);

// Error handling
app.use(errorHandler);

// Cron job to update expired offers every 5 minutes
cron.schedule('*/5 * * * *', async () => {
  console.log('Running offer expiration check...');
  try {
    await updateExpiredOffers();
  } catch (error) {
    console.error('Error updating expired offers:', error);
  }
});

// Start server
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

export default app;