import { makeId } from '../utils/id.js';

/**
 * GET    /api/portfolio               (?category=City+Skylines)
 * GET    /api/portfolio/:slug
 * POST   /api/admin/portfolio         (auth required)
 * PUT    /api/admin/portfolio/:id     (auth required)
 * DELETE /api/admin/portfolio/:id     (auth required)
 */
export default async function portfolioRoutes(fastify) {
  const portfolio = () => fastify.mongo.collection('portfolioItems');

  fastify.get('/portfolio', async (request) => {
    const { category } = request.query;
    const filter = category && category !== 'All' ? { category } : {};
    return portfolio().find(filter).sort({ order: 1 }).toArray();
  });

  fastify.get('/portfolio/:slug', async (request, reply) => {
    const doc = await portfolio().findOne({ slug: request.params.slug });
    if (!doc) return reply.code(404).send({ error: 'Not found' });
    return doc;
  });

  fastify.post(
    '/admin/portfolio',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const body = request.body || {};
      if (!body.title || !body.slug) {
        return reply.code(400).send({ error: 'title and slug are required' });
      }

      const existing = await portfolio().findOne({ slug: body.slug });
      if (existing) {
        return reply.code(409).send({ error: 'A project with that slug already exists' });
      }

      const doc = { _id: makeId('proj'), ...body };
      await portfolio().insertOne(doc);
      return reply.code(201).send(doc);
    }
  );

  fastify.put(
    '/admin/portfolio/:id',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const patch = { ...request.body };
      delete patch._id;

      const result = await portfolio().findOneAndUpdate(
        { _id: request.params.id },
        { $set: patch },
        { returnDocument: 'after' }
      );
      if (!result.value) return reply.code(404).send({ error: 'Not found' });
      return result.value;
    }
  );

  fastify.delete(
    '/admin/portfolio/:id',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const result = await portfolio().deleteOne({ _id: request.params.id });
      if (result.deletedCount === 0) return reply.code(404).send({ error: 'Not found' });
      return { success: true };
    }
  );
}
