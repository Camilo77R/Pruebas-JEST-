const INVALID_ID_MESSAGE = 'El id del usuario debe ser un numero entero positivo';
const INVALID_NAME_MESSAGE = 'El nombre del usuario es obligatorio';

function assertValidId(id) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new TypeError(INVALID_ID_MESSAGE);
  }
}

function assertValidName(name) {
  if (typeof name !== 'string' || name.trim() === '') {
    throw new TypeError(INVALID_NAME_MESSAGE);
  }
}

export function createUserManager(initialUsers = []) {
  const users = [...initialUsers];

  return {
    addUser(user) {
      assertValidId(user.id);
      assertValidName(user.name);

      const userAlreadyExists = users.some(
        (storedUser) => storedUser.id === user.id
      );

      if (userAlreadyExists) {
        throw new Error('Ya existe un usuario con ese id');
      }

      const normalizedUser = {
        id: user.id,
        name: user.name.trim(),
      };

      users.push(normalizedUser);
      return normalizedUser;
    },

    findUserById(id) {
      assertValidId(id);
      return users.find((user) => user.id === id) ?? null;
    },

    removeUserById(id) {
      assertValidId(id);

      const userIndex = users.findIndex((user) => user.id === id);

      if (userIndex === -1) {
        return null;
      }

      const [removedUser] = users.splice(userIndex, 1);
      return removedUser;
    },

    getUsers() {
      return [...users];
    },
  };
}

export { INVALID_ID_MESSAGE, INVALID_NAME_MESSAGE };
