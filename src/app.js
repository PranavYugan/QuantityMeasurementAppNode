import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

import sequelize from './config/db.js';
import './model/index.js'; // Ensure models are loaded and associated

import authRoutes from './routes/authRoutes.js';
import measurementRoutes from './routes/measurementRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/measurements', measurementRoutes);

const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true }).then(() => {
    console.log('Database connected and synchronized.');
    app.listen(PORT, () => console.log('Server running on port ' + PORT));
}).catch(err => {
    console.error('Failed to connect to the database:', err);
});