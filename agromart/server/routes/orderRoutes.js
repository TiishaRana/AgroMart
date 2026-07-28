const express = require('express');
const router = express.Router();
const {
  createOrder, getMyOrders, getFarmerOrders, getOrder,
  updateOrderStatus, cancelOrder, raiseDispute, getFarmerAnalytics,
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('buyer'), createOrder);
router.get('/my', protect, authorize('buyer'), getMyOrders);
router.get('/farmer', protect, authorize('farmer'), getFarmerOrders);
router.get('/analytics', protect, authorize('farmer'), getFarmerAnalytics);
router.get('/:id', protect, getOrder);
router.put('/:id/status', protect, authorize('farmer', 'admin'), updateOrderStatus);
router.put('/:id/cancel', protect, authorize('buyer'), cancelOrder);
router.put('/:id/dispute', protect, authorize('buyer'), raiseDispute);

module.exports = router;
