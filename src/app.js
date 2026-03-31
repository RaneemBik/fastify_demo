require('dotenv').config();

const fastifyFactory = require('fastify');
const databasePlugin = require('./plugins/database');
const userRoutes = require('./routes/users');

const PORT = process.env.PORT || 3000;

async function startServer() {
  const app = fastifyFactory({
    logger: true,
    ignoreTrailingSlash: true
  });

  await databasePlugin(app);
  app.register(userRoutes);

  app.get('/', async () => {
    return {
      message: 'Fastify API is running',
      routes: ['/users', '/users/:id']
    };
  });

  try {
    await app.listen({ port: PORT, host: '0.0.0.0' });
    app.log.info(`Server running at http://localhost:${PORT}`);
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

startServer();
