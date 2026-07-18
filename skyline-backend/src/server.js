import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';

import { config } from './config.js';
import { connectDb } from './db.js';
import authGuard from './middleware/authGuard.js';

import settingsRoutes from './routes/settings.routes.js';
import servicesRoutes from './routes/services.routes.js';
import portfolioRoutes from './routes/portfolio.routes.js';
import testimonialsRoutes from './routes/testimonials.routes.js';
import teamRoutes from './routes/team.routes.js';
import messagesRoutes from './routes/messages.routes.js';
import authRoutes from './routes/auth.routes.js';

async function buildServer() {
  const fastify = Fastify({ logger: true });

  // --- Database -----------------------------------------------------
  const db = await connectDb();
  fastify.decorate('mongo', db);

  // --- Core plugins ----------------------------------------------------
  await fastify.register(cors, {
    origin: config.corsOrigin,
    credentials: true
  });

  await fastify.register(jwt, {
    secret: config.jwtSecret,
    sign: { expiresIn: config.jwtExpiresIn }
  });

  await fastify.register(authGuard);

  // --- Routes, all under /api to match the frontend's Vite proxy -------
  await fastify.register(
    async (api) => {
      await api.register(settingsRoutes);
      await api.register(servicesRoutes);
      await api.register(portfolioRoutes);
      await api.register(testimonialsRoutes);
      await api.register(teamRoutes);
      await api.register(messagesRoutes);
      await api.register(authRoutes);
    },
    { prefix: '/api' }
  );

  fastify.get('/health', async () => ({ status: 'ok' }));

  return fastify;
}

async function start() {
  const fastify = await buildServer();
  try {
    await fastify.listen({ port: config.port, host: config.host });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}

start();
