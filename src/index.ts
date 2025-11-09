import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { logger } from './core/logger';
import { loadConfig } from './core/config';

loadConfig();
const app = express();
app.use(express.json());
app.use(cors());
app.use(helmet());

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.listen(process.env.PORT || 3000, () => {
    logger.info(`Server running on ${process.env.PORT}`);
});
