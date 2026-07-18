import { makeId } from '../utils/id.js';

/**
 * GET    /api/services
 * GET    /api/services/:slug
 * POST   /api/admin/services          (auth required)
 * PUT    /api/admin/services/:id      (auth required)
 * DELETE /api/admin/services/:id      (auth required)
 */
export default async function servicesRoutes(fastify) {
  const services = () => fastify.mongo.collection('services');

  fastify.get('/services', async () => {
    return services().find({}).sort({ order: 1 }).toArray();
  });

  fastify.get('/services/:slug', async (request, reply) => {
    const doc = await services().findOne({ slug: request.params.slug });
    if (!doc) return reply.code(404).send({ error: 'Not found' });
    return doc;
  });

  fastify.post(
    '/admin/services',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const body = request.body || {};
      if (!body.title || !body.slug) {
        return reply.code(400).send({ error: 'title and slug are required' });
      }

      const existing = await services().findOne({ slug: body.slug });
      if (existing) {
        return reply.code(409).send({ error: 'A service with that slug already exists' });
      }

      const doc = { _id: makeId('svc'), ...body };
      await services().insertOne(doc);
      return reply.code(201).send(doc);
    }
  );

  fastify.put(
    '/admin/services/:id',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const patch = { ...request.body };
      delete patch._id;

      const result = await services().findOneAndUpdate(
        { _id: request.params.id },
        { $set: patch },
        { returnDocument: 'after' }
      );
      if (!result.value) return reply.code(404).send({ error: 'Not found' });
      return result.value;
    }
  );

  fastify.delete(
    '/admin/services/:id',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const result = await services().deleteOne({ _id: request.params.id });
      if (result.deletedCount === 0) return reply.code(404).send({ error: 'Not found' });
      return { success: true };
    }
  );
}
