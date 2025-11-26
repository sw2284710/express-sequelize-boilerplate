import 'dotenv/config';
import app from './app';
import { sequelize } from './models';
import logger from './utils/logger';

const PORT = Number(process.env.PORT) || 3000;

(async () => {
  try {
    await sequelize.authenticate();
    logger.info('Database connection established');
    app.listen(PORT, () => logger.info(`Server listening on port ${PORT}`));
  } catch (err) {
    logger.error('Unable to start server', err);
    process.exit(1);
  }
})();
