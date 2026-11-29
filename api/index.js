// Vercel Function entry: serves the NestJS API under /api.
// The bundle is built by `nx build server` (see vercel.json).
const server = require('../dist/apps/server/vercel.js');

module.exports = server.default || server;
