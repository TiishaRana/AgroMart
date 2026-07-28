const express = require('express');
const router = express.Router();
const { getFarmerProfile, getFarmers, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

router.get('/farmers', getFarmers);
router.get('/farmers/:id', getFarmerProfile);
router.put('/profile', protect, upload.single('avatar'), updateProfile);

module.exports = router;
