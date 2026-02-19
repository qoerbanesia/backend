const path = require('path');

console.log('[Passenger] Starting application...');

try {
    const passengerPath = path.join(__dirname, 'dist/src/passenger.js');
    console.log('[Passenger] Loading from:', passengerPath);
    
    const app = require(passengerPath);
    
    // Handle ES6 default export
    module.exports = app.default || app;
    
    console.log('[Passenger] Application loaded successfully');
} catch (error) {
    console.error('[Passenger] Failed to load application');
    console.error('[Passenger] Error:', error.message);
    console.error('[Passenger] Stack:', error.stack);
    process.exit(1);
}
