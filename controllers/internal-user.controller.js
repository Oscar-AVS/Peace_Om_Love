// ========================================================
// Controlador: Usuarios Internos
// Proyecto: Peace Om Love Store
// Descripción: Controla la gestión de roles de usuarios.
// ========================================================

const InternalUser = require('../models/internal-user.model');

const VALID_ROLES = ['administrador', 'empleado'];

const getInternalUsers = (req, res) => {
  const users = InternalUser.getAllInternalUsers();

  res.render('pages/owner/users', {
    pageTitle: 'Usuarios Internos | Peace Om Love',
    activePage: 'users',
    users,
    message: null,
    error: null,
  });
};

const updateUserRole = (req, res) => {
  const { userId } = req.params;
  const { role } = req.body;

  if (!VALID_ROLES.includes(role)) {
    const users = InternalUser.getAllInternalUsers();

    return res.status(400).render('pages/owner/users', {
      pageTitle: 'Usuarios Internos | Peace Om Love',
      activePage: 'users',
      users,
      message: null,
      error: 'El rol seleccionado no es válido.',
    });
  }

  const updatedUser = InternalUser.updateInternalUserRole(userId, role);

  if (!updatedUser) {
    const users = InternalUser.getAllInternalUsers();

    return res.status(404).render('pages/owner/users', {
      pageTitle: 'Usuarios Internos | Peace Om Love',
      activePage: 'users',
      users,
      message: null,
      error: 'No se encontró el usuario seleccionado.',
    });
  }

  const users = InternalUser.getAllInternalUsers();

  return res.render('pages/owner/users', {
    pageTitle: 'Usuarios Internos | Peace Om Love',
    activePage: 'users',
    users,
    message: 'Rol actualizado correctamente.',
    error: null,
  });
};

module.exports = {
  getInternalUsers,
  updateUserRole,
};