const express = require('express');
const router = express.Router();
const {
  getDashboardStats, getUsers, toggleUserStatus, verifyFarmer,
  getAdminProducts, toggleFeatured, getAdminOrders, resolveDispute,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));

router.get('/stats', getDashboardStats);
router.get('/users', getUsers);
router.put('/users/:id/toggle', toggleUserStatus);
router.put('/users/:id/verify', verifyFarmer);
router.get('/products', getAdminProducts);
router.put('/products/:id/feature', toggleFeatured);
router.get('/orders', getAdminOrders);
router.put('/orders/:id/dispute', resolveDispute);

module.exports = router;
