import { createDefaultPreset } from 'ts-jest';

const tsJestTransformCfg = createDefaultPreset().transform;

const config = {
  testEnvironment: 'node',
  transform: {
    ...tsJestTransformCfg,
  },
  preset: 'ts-jest',
  testMatch: ['**/src/tests/**/*.test.ts'],
  clearMocks: true,
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'json', 'html'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/tests/**',
    '!src/**/*.d.ts',
    '!**/node_modules/**',
  ],
};

export default config;
