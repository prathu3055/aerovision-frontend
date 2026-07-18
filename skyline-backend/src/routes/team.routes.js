import { makeId } from '../utils/id.js';

/**
 * GET    /api/team
 * POST   /api/admin/team          (auth required)
 * PUT    /api/admin/team/:id      (auth required)
 * DELETE /api/admin/team/:id      (auth required)
 */
export default async function teamRoutes(fastify) {
  const team = () => fastify.mongo.collection('teamMembers');

  fastify.get('/team', async () => {
    return team().find({}).sort({ order: 1 }).toArray();
  });

  fastify.post(
    '/admin/team',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const body = request.body || {};
      if (!body.name || !body.role) {
        return reply.code(400).send({ error: 'name and role are required' });
      }
      const doc = { _id: makeId('team'), ...body };
      await team().insertOne(doc);
      return reply.code(201).send(doc);
    }
  );

  fastify.put(
    '/admin/team/:id',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const patch = { ...request.body };
      delete patch._id;

      const result = await team().findOneAndUpdate(
        { _id: request.params.id },
        { $set: patch },
        { returnDocument: 'after' }
      );
      if (!result.value) return reply.code(404).send({ error: 'Not found' });
      return result.value;
    }
  );

  fastify.delete(
    '/admin/team/:id',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const result = await team().deleteOne({ _id: request.params.id });
      if (result.deletedCount === 0) return reply.code(404).send({ error: 'Not found' });
      return { success: true };
    }
  );
}
