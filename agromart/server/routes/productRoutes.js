const express = require('express');
const router = express.Router();
const {
  getProducts, getProduct, createProduct, updateProduct, deleteProduct,
  getFeaturedProducts, getMyProducts,
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/my', protect, authorize('farmer'), getMyProducts);
router.get('/:id', getProduct);
router.post('/', protect, authorize('farmer'), upload.array('images', 5), createProduct);
router.put('/:id', protect, authorize('farmer', 'admin'), upload.array('images', 5), updateProduct);
router.delete('/:id', protect, authorize('farmer', 'admin'), deleteProduct);

module.exports = router;
