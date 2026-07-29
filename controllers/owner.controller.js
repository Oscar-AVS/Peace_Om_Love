// ========================================================
// Controlador: Dueño
// Proyecto: Peace Om Love Store
// Autores: NEVEN; María Fernanda Padmé Lakshmi Martinez Jara - Oscar Alexander Vilchis Soto (2026)
// Descripción: Controla las vistas principales del dueño.
// ========================================================

const Dashboard = require('../models/dashboard.model');

const getDashboard = (req, res) => {
  const summary = Dashboard.getDashboardSummary();
  const recentOrders = Dashboard.getRecentOrders();
  const lowStockProducts = Dashboard.getLowStockProducts();

  res.render('pages/owner/dashboard', {
    pageTitle: 'Panel del Dueño | Peace Om Love',
    activePage: 'dashboard',
    summary,
    recentOrders,
    lowStockProducts,
  });
};

module.exports = {
  getDashboard,
};