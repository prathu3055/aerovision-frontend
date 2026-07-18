import bcrypt from 'bcryptjs';

/**
 * POST /api/admin/login     -> { token, user }
 * POST /api/admin/logout    -> { success: true }
 * GET  /api/admin/me        -> { user }   (validates token)
 */
export default async function authRoutes(fastify) {
  const users = () => fastify.mongo.collection('users');

  fastify.post('/admin/login', async (request, reply) => {
    const { email, password } = request.body || {};
    if (!email || !password) {
      return reply.code(400).send({ error: 'email and password are required' });
    }

    const user = await users().findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return reply.code(401).send({ error: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return reply.code(401).send({ error: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' });
    }

    const safeUser = { _id: user._id, name: user.name, email: user.email, role: user.role };
    const token = fastify.jwt.sign(safeUser);

    return { token, user: safeUser };
  });

  fastify.post('/admin/logout', async () => {
    // JWTs are stateless — logout is handled client-side by discarding the
    // token. This route exists so the frontend's api/auth.js has something
    // symmetrical to call.
    return { success: true };
  });

  fastify.get(
    '/admin/me',
    { preHandler: [fastify.authenticate] },
    async (request) => {
      return { user: request.user };
    }
  );
}
