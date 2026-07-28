const Product = require('../models/Product');
const User = require('../models/User');

// @desc   Get all products (with filters)
// @route  GET /api/products
const getProducts = async (req, res) => {
  try {
    const {
      keyword, category, type, minPrice, maxPrice,
      city, isOrganic, isFeatured, farmer,
      sort = '-createdAt', page = 1, limit = 12,
    } = req.query;

    const query = { isActive: true };

    if (keyword) query.$text = { $search: keyword };
    if (category) query.category = category;
    if (type) query.type = type;
    if (isOrganic) query.isOrganic = isOrganic === 'true';
    if (isFeatured) query.isFeatured = true;
    if (farmer) query.farmer = farmer;
    if (city) query['location.city'] = new RegExp(city, 'i');
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Product.countDocuments(query);

    const products = await Product.find(query)
      .populate('farmer', 'name avatar farmName location averageRating isVerified')
      .sort(sort)
      .skip(skip)
      .limit(Number(limit));

    res.json({
      success: true,
      products,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get single product
// @route  GET /api/products/:id
const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('farmer', 'name avatar farmName location averageRating isVerified phone');

    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    // Increment views
    product.views += 1;
    await product.save({ validateBeforeSave: false });

    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Create product
// @route  POST /api/products
const createProduct = async (req, res) => {
  try {
    const data = { ...req.body, farmer: req.user._id };

    // Handle uploaded images
    if (req.files && req.files.length > 0) {
      data.images = req.files.map((f) =>
        f.path || `${process.env.SERVER_URL || 'http://localhost:5000'}/uploads/${f.filename}`
      );
    }

    // Set location from farmer's profile if not provided
    if (!data.location || !data.location.city) {
      const farmer = await User.findById(req.user._id);
      if (farmer?.location) data.location = farmer.location;
    }

    const product = await Product.create(data);
    await product.populate('farmer', 'name avatar farmName');

    res.status(201).json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Update product
// @route  PUT /api/products/:id
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    if (
      product.farmer.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this product' });
    }

    const updates = { ...req.body };
    if (req.files && req.files.length > 0) {
      updates.images = req.files.map((f) =>
        f.path || `${process.env.SERVER_URL || 'http://localhost:5000'}/uploads/${f.filename}`
      );
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).populate('farmer', 'name avatar farmName');

    res.json({ success: true, product: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Delete product
// @route  DELETE /api/products/:id
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    if (
      product.farmer.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await product.deleteOne();
    res.json({ success: true, message: 'Product removed' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get featured products
// @route  GET /api/products/featured
const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true, isFeatured: true })
      .populate('farmer', 'name avatar farmName isVerified')
      .limit(8)
      .sort('-createdAt');
    res.json({ success: true, products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get farmer's own products
// @route  GET /api/products/my
const getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ farmer: req.user._id }).sort('-createdAt');
    res.json({ success: true, products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getProducts, getProduct, createProduct, updateProduct, deleteProduct,
  getFeaturedProducts, getMyProducts,
};
