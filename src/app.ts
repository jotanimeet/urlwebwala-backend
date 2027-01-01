import 'dotenv/config';
import bodyParser from 'body-parser';
import express from 'express';
import apiRoutes from './routes/index.ts';
import errorHandler from './middleware/errorHandler.ts';
import notFound from './middleware/notFound.ts';
const app = express();

app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use('/api', apiRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;

