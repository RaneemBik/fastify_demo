const userService = require('../services/userService');

function sendError(reply, error) {
  return reply.code(error.statusCode || 500).send({ message: error.message });
}

function buildUserController(fastify) {
  return {
    async createUser(request, reply) {
      try {
        const user = await userService.createUser(fastify.usersCollection, request.body);
        return reply.code(201).send(user);
      } catch (error) {
        return sendError(reply, error);
      }
    },

    async getUsers(request, reply) {
      try {
        const users = await userService.getUsers(fastify.usersCollection);
        return reply.send(users);
      } catch (error) {
        return sendError(reply, error);
      }
    },

    async getUserById(request, reply) {
      try {
        const user = await userService.getUserById(fastify.usersCollection, request.params.id);
        return reply.send(user);
      } catch (error) {
        return sendError(reply, error);
      }
    },

    async updateUser(request, reply) {
      try {
        const user = await userService.updateUser(
          fastify.usersCollection,
          request.params.id,
          request.body
        );
        return reply.send(user);
      } catch (error) {
        return sendError(reply, error);
      }
    },

    async deleteUser(request, reply) {
      try {
        const result = await userService.deleteUser(fastify.usersCollection, request.params.id);
        return reply.send(result);
      } catch (error) {
        return sendError(reply, error);
      }
    }
  };
}

module.exports = buildUserController;
