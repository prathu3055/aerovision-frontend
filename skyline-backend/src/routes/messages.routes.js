import { makeId } from '../utils/id.js';

/**
 * POST   /api/contact                    (public — submits the contact form)
 * GET    /api/admin/messages             (auth required)
 * PUT    /api/admin/messages/:id         (auth required — update status)
 * DELETE /api/admin/messages/:id         (auth required)
 */
export default async function messagesRoutes(fastify) {
  const messages = () => fastify.mongo.collection('messages');

  fastify.post('/contact', async (request, reply) => {
    const body = request.body || {};
    if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return reply
        .code(400)
        .send({ error: 'name, email and message are required.' });
    }

    const doc = {
      _id: makeId('msg'),
      name: body.name,
      email: body.email,
      phone: body.phone || '',
      projectType: body.projectType || '',
      message: body.message,
      status: 'new',
      createdAt: new Date().toISOString()
    };
    await messages().insertOne(doc);
    return reply.code(201).send(doc);
  });

  fastify.get(
    '/admin/messages',
    { preHandler: [fastify.authenticate] },
    async () => {
      return messages().find({}).sort({ createdAt: -1 }).toArray();
    }
  );

  fastify.put(
    '/admin/messages/:id',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const { status } = request.body || {};
      if (!status) return reply.code(400).send({ error: 'status is required' });

      const result = await messages().findOneAndUpdate(
        { _id: request.params.id },
        { $set: { status } },
        { returnDocument: 'after' }
      );
      if (!result.value) return reply.code(404).send({ error: 'Not found' });
      return result.value;
    }
  );

  fastify.delete(
    '/admin/messages/:id',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const result = await messages().deleteOne({ _id: request.params.id });
      if (result.deletedCount === 0) return reply.code(404).send({ error: 'Not found' });
      return { success: true };
    }
  );
}
