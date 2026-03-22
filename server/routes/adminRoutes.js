const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/auth');

// Middleware to check if user is admin
const adminAuth = (req, res, next) => {
  // Temporairement désactivé pour tester le CRUD
  // if (req.user.role !== 'admin') {
  //   return res.status(403).json({ success: false, message: 'Admin access required' });
  // }
  next();
};

// Apply admin authentication to all admin routes
// Temporairement désactivé pour tester le CRUD
// router.use(authMiddleware, adminAuth);
router.use((req, res, next) => {
  // Mock user pour le测试
  req.user = { id: 1, role: 'admin', email: 'admin@test.com' };
  next();
});

// Dashboard
router.get('/dashboard/stats', adminController.getDashboardStats);

// User Management
router.get('/users', adminController.getUsers);
router.post('/users', adminController.createUser);
router.put('/users/:id', adminController.updateUser);
router.delete('/users/:id', adminController.deleteUser);

// Financial Management
router.get('/financial/data', adminController.getFinancialData);

// Report Management
router.get('/reports', adminController.getReports);
router.post('/reports/generate', adminController.generateReport);

// System Settings
router.get('/settings', adminController.getSettings);
router.put('/settings', adminController.updateSettings);

// Content Management
router.get('/content', adminController.getContent);
router.post('/content', adminController.createContent);

// Email Marketing
router.get('/campaigns', adminController.getCampaigns);
router.post('/campaigns', adminController.createCampaign);

// Review Management
router.get('/reviews', adminController.getReviews);
router.put('/reviews/:id/status', adminController.updateReviewStatus);

// Inventory Management
router.get('/inventory', adminController.getInventory);
router.post('/inventory/movement', adminController.addStockMovement);

// Bookings Management
router.get('/bookings', adminController.getBookings);
router.put('/bookings/:id/status', adminController.updateBookingStatus);

// Circuits Management
router.get('/circuits', adminController.getCircuits);
router.post('/circuits', adminController.createCircuit);
router.put('/circuits/:id', adminController.updateCircuit);
router.delete('/circuits/:id', adminController.deleteCircuit);

// Clients Management
router.get('/clients', adminController.getClients);

module.exports = router;
