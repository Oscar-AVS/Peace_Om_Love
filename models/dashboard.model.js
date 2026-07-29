// ========================================================
// Modelo: Dashboard
// Proyecto: Peace Om Love Store
// Autores: NEVEN; María Fernanda Padmé Lakshmi Martinez Jara - Oscar Alexander Vilchis Soto (2026)
// Descripción: Simula la información general del negocio.
// Más adelante este archivo consultará la base de datos.
// ========================================================

const dashboardSummary = {
  registeredProducts: 48,
  completedSales: 126,
  pendingOrders: 9,
  registeredClients: 312,
};

const recentOrders = [
  {
    id: 'ORD-001',
    clientName: 'María López',
    total: 580,
    status: 'Pendiente',
  },
  {
    id: 'ORD-002',
    clientName: 'Ana Torres',
    total: 320,
    status: 'Pagado',
  },
  {
    id: 'ORD-003',
    clientName: 'Sofía Ramírez',
    total: 760,
    status: 'En preparación',
  },
];

const lowStockProducts = [
  {
    name: 'Vela Lavanda',
    category: 'Velas Artesanales',
    stock: 3,
  },
  {
    name: 'Incienso Mirra',
    category: 'Inciensos',
    stock: 2,
  },
  {
    name: 'Vela Jazmín',
    category: 'Velas Artesanales',
    stock: 4,
  },
];

const getDashboardSummary = () => dashboardSummary;

const getRecentOrders = () => recentOrders;

const getLowStockProducts = () => lowStockProducts;

module.exports = {
  getDashboardSummary,
  getRecentOrders,
  getLowStockProducts,
};