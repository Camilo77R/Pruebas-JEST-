export default {
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  collectCoverageFrom: [
    'app.js',
    'controllers/**/*.js',
    'routes/**/*.js',
    'utils/**/*.js',
  ],
  coveragePathIgnorePatterns: [
    '/node_modules/',
    '/server.js',
    '/config/',
    '/models/',
  ],
};
