#!/usr/bin/env node

// Set require.main untuk app-root-path
if (!require.main) {
  require.main = module;
}

// Set module.filename jika belum ada
if (!module.filename) {
  module.filename = __filename;
}

// Polyfill crypto untuk Node 18
const { webcrypto } = require('crypto');
global.crypto = webcrypto;

// Load aplikasi
console.log('[Passenger Entry] Loading application from:', __dirname);

try {
  const app = require('./dist/src/main.js');
  
  if (typeof app === 'function') {
    console.log('[Passenger Entry] App exported successfully as function');
    module.exports = app;
  } else if (app && typeof app.default === 'function') {
    console.log('[Passenger Entry] App.default exported');
    module.exports = app.default;
  } else {
    console.log('[Passenger Entry] App exported, type:', typeof app);
    module.exports = app;
  }
} catch (error) {
  console.error('[Passenger Entry] Failed to load app:', error);
  throw error;
}
