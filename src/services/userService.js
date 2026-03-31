const { ObjectId } = require('mongodb');

function isValidObjectId(id) {
  return ObjectId.isValid(id) && String(new ObjectId(id)) === id;
}

function withLifecycleFields(user) {
  return {
    ...user,
    updatedAt: user.updatedAt ?? null,
    deletedAt: user.deletedAt ?? null
  };
}

async function createUser(usersCollection, payload) {
  const { name, age, course } = payload || {};
  const now = new Date();

  const newUser = {
    name,
    age,
    course: course || 'Not specified',
    createdAt: now,
    updatedAt: now,
    deletedAt: null
  };

  const result = await usersCollection.insertOne(newUser);
  return usersCollection.findOne({ _id: result.insertedId });
}

async function getUsers(usersCollection) {
  const users = await usersCollection.find({ deletedAt: null }).toArray();
  return users.map((user) => {
    const normalized = withLifecycleFields(user);
    const { deletedAt, ...safeUser } = normalized;
    return safeUser;
  });
}

async function getUserById(usersCollection, id) {
  if (!isValidObjectId(id)) {
    const error = new Error('Invalid user id format.');
    error.statusCode = 400;
    throw error;
  }

  const user = await usersCollection.findOne({ _id: new ObjectId(id), deletedAt: null });
  if (!user) {
    const error = new Error('User not found.');
    error.statusCode = 404;
    throw error;
  }

  return withLifecycleFields(user);
}

async function updateUser(usersCollection, id, payload) {
  const { name, age, course } = payload || {};

  if (!isValidObjectId(id)) {
    const error = new Error('Invalid user id format.');
    error.statusCode = 400;
    throw error;
  }

  const updates = {
    ...(name ? { name } : {}),
    ...(age ? { age } : {}),
    ...(course ? { course } : {}),
    updatedAt: new Date()
  };

  const result = await usersCollection.updateOne(
    { _id: new ObjectId(id), deletedAt: null },
    { $set: updates }
  );

  if (result.matchedCount === 0) {
    const error = new Error('User not found.');
    error.statusCode = 404;
    throw error;
  }

  const updatedUser = await usersCollection.findOne({ _id: new ObjectId(id), deletedAt: null });
  return withLifecycleFields(updatedUser);
}

async function deleteUser(usersCollection, id) {
  if (!isValidObjectId(id)) {
    const error = new Error('Invalid user id format.');
    error.statusCode = 400;
    throw error;
  }

  const now = new Date();
  const result = await usersCollection.updateOne(
    { _id: new ObjectId(id), deletedAt: null },
    { $set: { deletedAt: now, updatedAt: now } }
  );

  if (result.matchedCount === 0) {
    const error = new Error('User not found.');
    error.statusCode = 404;
    throw error;
  }

  return { message: 'User deleted successfully.' };
}

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
};
