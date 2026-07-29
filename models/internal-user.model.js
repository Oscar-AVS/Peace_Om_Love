// ========================================================
// Modelo: Usuarios Internos
// Proyecto: Peace Om Love Store
// Autores: NEVEN; María Fernanda Padmé Lakshmi Martinez Jara - Oscar Alexander Vilchis Soto (2026)
// Descripción: Simula usuarios internos del negocio.
// Más adelante este archivo consultará y actualizará MySQL.
// ========================================================

const internalUsers = [
  {
    id: 1,
    name: 'María Fernanda López',
    email: 'maria@peaceomlove.com',
    role: 'administrador',
    status: 'activo',
  },
  {
    id: 2,
    name: 'Carlos Hernández',
    email: 'carlos@peaceomlove.com',
    role: 'empleado',
    status: 'activo',
  },
  {
    id: 3,
    name: 'Ana Paula Torres',
    email: 'ana@peaceomlove.com',
    role: 'empleado',
    status: 'activo',
  },
  {
    id: 4,
    name: 'Sofía Ramírez',
    email: 'sofia@peaceomlove.com',
    role: 'administrador',
    status: 'inactivo',
  },
];

const getAllInternalUsers = () => internalUsers;

const findInternalUserById = (userId) => {
  const parsedUserId = Number(userId);

  return internalUsers.find((user) => user.id === parsedUserId);
};

const updateInternalUserRole = (userId, newRole) => {
  const user = findInternalUserById(userId);

  if (!user) {
    return null;
  }

  user.role = newRole;

  return user;
};

module.exports = {
  getAllInternalUsers,
  findInternalUserById,
  updateInternalUserRole,
};