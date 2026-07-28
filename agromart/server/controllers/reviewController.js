const Review = require('../models/Review');
const Product = require('../models/Product');
const User = require('../models/User');
const Order = require('../models/Order');

const updateRatings = async (targetId, targetModel) => {
  const query = targetModel === 'Product' ? { product: targetId } : { targetUser: targetId };
  const reviews = await Review.find(query);
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const Model = targetModel === 'Product' ? Product : User;
  await Model.findByIdAndUpdate(targetId, {
    averageRating: Math.round(avg * 10) / 10,
    totalRatings: reviews.length,
  });
};

// @desc   Create review for product
// @route  POST /api/reviews/product/:productId
const createProductReview = async (req, res) => {
  try {
    const { rating, title, comment } = req.body;
    const productId = req.params.productId;

    // Verify purchase
    const order = await Order.findOne({
      buyer: req.user._id,
      'items.product': productId,
      status: 'delivered',
    });

    const existing = await Review.findOne({ reviewer: req.user._id, product: productId });
    if (existing) return res.status(400).json({ success: false, message: 'Already reviewed this product' });

    const review = await Review.create({
      reviewer: req.user._id,
      product: productId,
      order: order?._id,
      rating,
      title,
      comment,
      isVerifiedPurchase: !!order,
    });

    await updateRatings(productId, 'Product');
    await review.populate('reviewer', 'name avatar');

    res.status(201).json({ success: true, review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Create review for farmer
// @route  POST /api/reviews/user/:userId
const createUserReview = async (req, res) => {
  try {
    const { rating, title, comment } = req.body;
    const targetUserId = req.params.userId;

    const existing = await Review.findOne({ reviewer: req.user._id, targetUser: targetUserId });
    if (existing) return res.status(400).json({ success: false, message: 'Already reviewed this user' });

    const review = await Review.create({
      reviewer: req.user._id,
      targetUser: targetUserId,
      rating, title, comment,
    });

    await updateRatings(targetUserId, 'User');
    await review.populate('reviewer', 'name avatar');

    res.status(201).json({ success: true, review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get reviews for product
// @route  GET /api/reviews/product/:productId
const getProductReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate('reviewer', 'name avatar')
      .sort('-createdAt');
    res.json({ success: true, reviews });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get reviews for farmer
// @route  GET /api/reviews/user/:userId
const getUserReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ targetUser: req.params.userId })
      .populate('reviewer', 'name avatar')
      .sort('-createdAt');
    res.json({ success: true, reviews });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createProductReview, createUserReview, getProductReviews, getUserReviews };
