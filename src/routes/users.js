const buildUserController = require('../controllers/userController');
const {
  userBodySchema,
  userUpdateBodySchema,
  userIdParamsSchema
} = require('../schemas/userSchema');

async function userRoutes(fastify) {
  const userController = buildUserController(fastify);

  fastify.post('/users', {
    schema: {
      body: userBodySchema
    },
    handler: userController.createUser
  });

  fastify.get('/users', userController.getUsers);

  fastify.get('/users/:id', {
    schema: {
      params: userIdParamsSchema
    },
    handler: userController.getUserById
  });

  fastify.put('/users/:id', {
    schema: {
      params: userIdParamsSchema,
      body: userUpdateBodySchema
    },
    handler: userController.updateUser
  });

  fastify.delete('/users/:id', {
    schema: {
      params: userIdParamsSchema
    },
    handler: userController.deleteUser
  });
}

module.exports = userRoutes;
