import 'dotenv/config';
import bodyParser from 'body-parser';
import express from 'express';
import apiRoutes from './routes/index.ts';
import errorHandler from './middleware/errorHandler.js';
import notFound from './middleware/notFound.js';
import connectDB from './config/db.config.ts';
import seedAdmin from './seeder/admin.seed.ts';
const app = express();

app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use('/api', apiRoutes);
app.use(notFound);
app.use(errorHandler);

const initializeDatabase = async () => {
    await connectDB();
    await seedAdmin();
};

initializeDatabase();

export default app;

