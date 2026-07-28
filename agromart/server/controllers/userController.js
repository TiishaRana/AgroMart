const User = require('../models/User');
const Product = require('../models/Product');

// @desc   Get public farmer profile
// @route  GET /api/users/farmers/:id
const getFarmerProfile = async (req, res) => {
  try {
    const farmer = await User.findOne({ _id: req.params.id, role: 'farmer', isActive: true })
      .select('-password -resetPasswordToken -resetPasswordExpire');
    if (!farmer) return res.status(404).json({ success: false, message: 'Farmer not found' });

    const products = await Product.find({ farmer: farmer._id, isActive: true })
      .sort('-createdAt').limit(12);

    res.json({ success: true, farmer, products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get all verified farmers (public listing)
// @route  GET /api/users/farmers
const getFarmers = async (req, res) => {
  try {
    const { city, page = 1, limit = 12 } = req.query;
    const query = { role: 'farmer', isActive: true };
    if (city) query['location.city'] = new RegExp(city, 'i');

    const skip = (Number(page) - 1) * Number(limit);
    const total = await User.countDocuments(query);
    const farmers = await User.find(query)
      .select('name avatar farmName farmDescription location averageRating totalRatings isVerified createdAt')
      .sort('-averageRating')
      .skip(skip)
      .limit(Number(limit));

    res.json({ success: true, farmers, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Update own profile
// @route  PUT /api/users/profile
const updateProfile = async (req, res) => {
  try {
    const allowedFields = ['name', 'phone', 'location', 'farmName', 'farmDescription', 'farmSize'];
    const updates = {};
    allowedFields.forEach((f) => { if (req.body[f] !== undefined) updates[f] = req.body[f]; });

    if (req.file) {
      updates.avatar = req.file.path || `${process.env.SERVER_URL || 'http://localhost:5000'}/uploads/${req.file.filename}`;
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true, runValidators: true,
    }).select('-password');

    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getFarmerProfile, getFarmers, updateProfile };
