import { Sequelize } from 'sequelize';

import { env } from './env';

export const sequelize =
  env.nodeEnv === 'test'
    ? new Sequelize('sqlite::memory:', { logging: false })
    : new Sequelize(env.db.name, env.db.user, env.db.pass, {
        host: env.db.host,
        port: env.db.port,
        dialect: env.db.dialect,
        logging: false,
      });

export async function connectDB() {
  try {
    await sequelize.authenticate();
    await import('../modules/devices/device.model');
    await sequelize.sync();
  } catch (err) {
    console.error('Database connection failed:', err);
    process.exit(1);
  }
}
