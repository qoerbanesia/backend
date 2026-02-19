"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const platform_express_1 = require("@nestjs/platform-express");
const app_module_1 = require("./app.module");
const express_1 = __importDefault(require("express"));
const server = (0, express_1.default)();
async function bootstrap() {
    console.log('[Passenger Bootstrap] Creating NestJS application...');
    const app = await core_1.NestFactory.create(app_module_1.AppModule, new platform_express_1.ExpressAdapter(server), {
        logger: ['error', 'warn', 'log'],
    });
    app.enableCors();
    await app.init();
    console.log('[Passenger Bootstrap] Application ready');
}
bootstrap().catch(err => {
    console.error('[Passenger Bootstrap] Error:', err);
    process.exit(1);
});
exports.default = server;
//# sourceMappingURL=passenger.js.map