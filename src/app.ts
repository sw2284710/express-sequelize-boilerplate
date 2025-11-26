import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import logger from './utils/logger';
import routes from './routes';
import errorHandler from './middlewares/error.middleware';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan('combined', { stream: { write: (msg: string) => logger.info(msg.trim()) } }));

app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: Date.now() }));

app.use('/api', routes);
app.use(errorHandler);

export default app;
