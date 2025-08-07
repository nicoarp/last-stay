import { beforeAll, afterAll } from 'vitest';
import dotenv from 'dotenv';

// Load test environment variables
dotenv.config({ path: '.env.test' });

beforeAll(() => {
  // Setup test database or mocks if needed
  console.log('Setting up tests...');
});

afterAll(() => {
  // Cleanup
  console.log('Cleaning up tests...');
});