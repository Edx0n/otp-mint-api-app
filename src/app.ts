import fastify from 'fastify';
import otpRoutes from './routes/otp';
export const buildApp = () => {
  const app = fastify({ logger: true });
  app.register(otpRoutes, { prefix: '/api/otp' });
  return app;
};