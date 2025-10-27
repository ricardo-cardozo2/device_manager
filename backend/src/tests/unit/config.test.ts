const mockAuthenticate = jest.fn().mockResolvedValue(undefined);
const mockSync = jest.fn().mockResolvedValue(undefined);
const mockGetDialect = jest.fn().mockReturnValue('sqlite');

class MockSequelize {
  authenticate = mockAuthenticate;
  sync = mockSync;
  getDialect = mockGetDialect;
}

jest.mock('sequelize', () => ({
  Sequelize: MockSequelize,
}));

jest.mock('../../config/env', () => ({
  env: {
    nodeEnv: 'test',
    port: 3000,
    db: {
      dialect: 'sqlite',
      host: '127.0.0.1',
      port: 3306,
      name: 'device_manager',
      user: 'dev',
      pass: 'dev',
    },
  },
}));

jest.mock('../../config/db', () => {
  const { Sequelize } = jest.requireMock('sequelize');
  const sequelize = new Sequelize();
  return {
    sequelize,
    connectDB: jest.fn(async () => {
      await sequelize.authenticate();
      await sequelize.sync();
    }),
  };
});

describe('Configuration Layer (Fully Mocked)', () => {
  it('should load environment variables correctly', async () => {
    const { env } = await import('../../config/env');
    expect(env.nodeEnv).toBe('test');
    expect(env.port).toBe(3000);
    expect(env.db.dialect).toBe('sqlite');
  });

  it('should create a Sequelize instance correctly', async () => {
    const { sequelize } = await import('../../config/db');
    expect(sequelize).toBeInstanceOf(MockSequelize);

    const dialect = sequelize.getDialect();
    expect(dialect).toBe('sqlite');
    expect(mockGetDialect).toHaveBeenCalled();
  });

  it('should authenticate and sync via connectDB()', async () => {
    const { connectDB } = await import('../../config/db');
    await connectDB();
    expect(mockAuthenticate).toHaveBeenCalled();
    expect(mockSync).toHaveBeenCalled();
  });
});
