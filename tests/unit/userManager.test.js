import {
  createUserManager,
  INVALID_ID_MESSAGE,
} from '../../utils/userManager.js';

describe('user manager', () => {
  test('debe agregar un usuario nuevo', () => {
    const userManager = createUserManager();

    expect(userManager.addUser({ id: 1, name: 'Camilo' })).toEqual({
      id: 1,
      name: 'Camilo',
    });
  });

  test('debe buscar un usuario por id', () => {
    const userManager = createUserManager([{ id: 1, name: 'Camilo' }]);

    expect(userManager.findUserById(1)).toEqual({
      id: 1,
      name: 'Camilo',
    });
  });

  test('debe eliminar un usuario por id', () => {
    const userManager = createUserManager([{ id: 1, name: 'Camilo' }]);

    expect(userManager.removeUserById(1)).toEqual({
      id: 1,
      name: 'Camilo',
    });
    expect(userManager.getUsers()).toEqual([]);
  });

  test('debe rechazar ids invalidos', () => {
    const userManager = createUserManager();

    expect(() => userManager.findUserById(0)).toThrow(INVALID_ID_MESSAGE);
  });
});
