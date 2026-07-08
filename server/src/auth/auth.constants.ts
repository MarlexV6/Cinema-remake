export const jwtConstants = {
  secret:
    process.env.JWT_SECRET ??
    'cinema-dev-secret-change-before-production',
  expiresIn: process.env.JWT_EXPIRES_IN ?? '1d',
};