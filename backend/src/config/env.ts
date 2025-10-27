import 'dotenv/config';

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 3000),
  db: {
    dialect: (process.env.DB_DIALECT ?? 'mysql') as 'mysql' | 'sqlite' | 'postgres',
    host: process.env.DB_HOST ?? '127.0.0.1',
    port: Number(process.env.DB_PORT ?? 3306),
    name: process.env.DB_NAME ?? 'device_manager',
    user: process.env.DB_USER ?? 'dev',
    pass: process.env.DB_PASS ?? 'dev',
  },
};
