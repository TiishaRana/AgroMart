const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    reviewer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    // Review can be for a product or a user (farmer/buyer)
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    targetUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, trim: true },
    comment: { type: String, required: true, trim: true },
    images: [{ type: String }],
    isVerifiedPurchase: { type: Boolean, default: false },
    helpful: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

// One review per user per product/targetUser
reviewSchema.index({ reviewer: 1, product: 1 }, { unique: true, sparse: true });
reviewSchema.index({ reviewer: 1, targetUser: 1 }, { unique: true, sparse: true });

module.exports = mongoose.model('Review', reviewSchema);
