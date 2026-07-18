import { makeId } from '../utils/id.js';

/**
 * GET    /api/testimonials
 * POST   /api/admin/testimonials       (auth required)
 * PUT    /api/admin/testimonials/:id   (auth required)
 * DELETE /api/admin/testimonials/:id   (auth required)
 */
export default async function testimonialsRoutes(fastify) {
  const testimonials = () => fastify.mongo.collection('testimonials');

  fastify.get('/testimonials', async () => {
    return testimonials().find({}).sort({ order: 1 }).toArray();
  });

  fastify.post(
    '/admin/testimonials',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const body = request.body || {};
      if (!body.name || !body.quote) {
        return reply.code(400).send({ error: 'name and quote are required' });
      }
      const doc = { _id: makeId('test'), ...body };
      await testimonials().insertOne(doc);
      return reply.code(201).send(doc);
    }
  );

  fastify.put(
    '/admin/testimonials/:id',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const patch = { ...request.body };
      delete patch._id;

      const result = await testimonials().findOneAndUpdate(
        { _id: request.params.id },
        { $set: patch },
        { returnDocument: 'after' }
      );
      if (!result.value) return reply.code(404).send({ error: 'Not found' });
      return result.value;
    }
  );

  fastify.delete(
    '/admin/testimonials/:id',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const result = await testimonials().deleteOne({ _id: request.params.id });
      if (result.deletedCount === 0) return reply.code(404).send({ error: 'Not found' });
      return { success: true };
    }
  );
}
