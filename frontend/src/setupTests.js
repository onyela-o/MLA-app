import '@testing-library/jest-dom';
/**
 * Jest global setup file.
 * Polyfills fetch for Firebase and API calls in Node.js environment.
 */
globalThis.fetch = (...args) =>
  import('node-fetch').then(({ default: fetch }) => fetch(...args));

