"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jwtConstants = void 0;
exports.jwtConstants = {
    secret: process.env.JWT_SECRET ??
        'cinema-dev-secret-change-before-production',
    expiresIn: process.env.JWT_EXPIRES_IN ?? '1d',
};
//# sourceMappingURL=auth.constants.js.map