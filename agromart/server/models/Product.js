const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ['vegetables', 'fruits', 'grains', 'dairy', 'equipment', 'seeds', 'fertilizers', 'other'],
      required: true,
    },
    type: { type: String, enum: ['crop', 'equipment'], default: 'crop' },
    images: [{ type: String }],
    price: { type: Number, required: true, min: 0 },
    priceUnit: { type: String, default: 'kg', enum: ['kg', 'quintal', 'ton', 'piece', 'dozen', 'liter', 'day'] },
    quantity: { type: Number, required: true, min: 0 },
    quantityUnit: { type: String, default: 'kg' },
    minimumOrder: { type: Number, default: 1 },
    harvestDate: { type: Date },
    availableUntil: { type: Date },
    isOrganic: { type: Boolean, default: false },
    // Equipment-specific
    isRental: { type: Boolean, default: false },
    rentalPricePerDay: { type: Number },
    // Location
    location: {
      city: { type: String },
      state: { type: String },
      pincode: { type: String },
    },
    // Status
    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    // Ratings
    averageRating: { type: Number, default: 0 },
    totalRatings: { type: Number, default: 0 },
    totalSales: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
    tags: [{ type: String }],
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1, type: 1, isActive: 1 });
productSchema.index({ 'location.city': 1 });

module.exports = mongoose.model('Product', productSchema);
