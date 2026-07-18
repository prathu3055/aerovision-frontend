/**
 * GET   /api/settings
 * PUT   /api/admin/settings   (auth required)
 *
 * `settings` is a singleton document with a fixed _id of "settings".
 */
export default async function settingsRoutes(fastify) {
  const settings = () => fastify.mongo.collection('settings');

  fastify.get('/settings', async (request, reply) => {
    const doc = await settings().findOne({ _id: 'settings' });
    if (!doc) return reply.code(404).send({ error: 'Not found' });
    return doc;
  });

  fastify.put(
    '/admin/settings',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const patch = { ...request.body };
      delete patch._id;

      await settings().updateOne({ _id: 'settings' }, { $set: patch }, { upsert: true });
      const updated = await settings().findOne({ _id: 'settings' });
      return updated;
    }
  );
}
