import nextJest from 'next/jest.js';
const createJestConfig=nextJest({dir:'./'});
export default createJestConfig({testEnvironment:'jsdom',setupFilesAfterEnv:['<rootDir>/jest.setup.ts'],testMatch:['<rootDir>/tests/**/*.test.tsx'],moduleNameMapper:{'^@/(.*)$':'<rootDir>/$1'}});
