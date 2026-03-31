const userBodySchema = {
  type: 'object',
  required: ['name', 'age'],
  additionalProperties: false,
  properties: {
    name: { type: 'string', minLength: 1 },
    age: { type: 'number', minimum: 1 },
    course: { type: 'string' }
  }
};

const userUpdateBodySchema = {
  type: 'object',
  additionalProperties: false,
  minProperties: 1,
  properties: {
    name: { type: 'string', minLength: 1 },
    age: { type: 'number', minimum: 1 },
    course: { type: 'string' }
  }
};

const userIdParamsSchema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' }
  }
};

module.exports = {
  userBodySchema,
  userUpdateBodySchema,
  userIdParamsSchema
};
