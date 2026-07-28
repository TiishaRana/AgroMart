const express = require('express');
const router = express.Router();
const {
  createProductReview, createUserReview, getProductReviews, getUserReviews,
} = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

router.post('/product/:productId', protect, createProductReview);
router.post('/user/:userId', protect, createUserReview);
router.get('/product/:productId', getProductReviews);
router.get('/user/:userId', getUserReviews);

module.exports = router;
