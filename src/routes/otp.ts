import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import * as service from '../services/otpService';
export default async function (fastify: FastifyInstance) {
  fastify.get('/', () => service.listRecords());
  fastify.get('/:id', (req, res) => {
    const { id } = z.object({ id: z.string() }).parse(req.params);
    const record = service.getRecord(id);
    if (!record) return res.status(404).send({ message: 'Not found' });
    return record;
  });
  fastify.post('/:id/verify', (req) => {
    const { id } = z.object({ id: z.string() }).parse(req.params);
    const { token } = z.object({ token: z.string() }).parse(req.body);
    return { valid: service.verifyToken(id, token) };
  });
}