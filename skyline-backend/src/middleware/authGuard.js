import fp from 'fastify-plugin';

/**
 * Adds `fastify.authenticate`, a preHandler that verifies the JWT sent as
 * `Authorization: Bearer <token>`. Use on any /api/admin/* route:
 *
 *   fastify.get('/admin/messages', { preHandler: [fastify.authenticate] }, handler)
 */
async function authGuard(fastify) {
  fastify.decorate('authenticate', async (request, reply) => {
    try {
      await request.jwtVerify();
    } catch (err) {
      reply.code(401).send({ error: 'Unauthorized', message: 'Invalid or missing token.' });
    }
  });
}

export default fp(authGuard);
