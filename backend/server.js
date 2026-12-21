require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const cookieParser = require('cookie-parser');
const locationRoutes = require('./routes/locationRoutes');
const identificationRoutes = require('./routes/identificationRoutes');
const pickupRoutes = require('./routes/pickupRoutes');
const communityRoutes = require('./routes/communityRoutes');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();

const allowedOrigins = new Set([
  'https://greensort10.netlify.app',
  'http://localhost:5173',
  ...(process.env.FRONTEND_URL ? [process.env.FRONTEND_URL.replace(/\/$/, '')] : []),
]);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    return callback(new Error(`Origin ${origin} is not allowed by CORS`));
  },
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get('/', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'GreenSort backend is running' });
});

app.get('/api', (req, res) => {
  res.json({ message: 'Welcome to the GreenSort API!' });
});

app.use('/api/auth', userRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/identify', identificationRoutes);
app.use('/api/pickups', pickupRoutes);
app.use('/api/community', communityRoutes);

const uploadsDirectory = path.join(process.cwd(), 'uploads');
fs.mkdirSync(uploadsDirectory, { recursive: true });
app.use('/uploads', express.static(uploadsDirectory));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
};

startServer();
