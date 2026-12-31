
const express = require('express');
const router = express.Router();

const {
    getMyProfile,
    getUserProfile,
    updateProfile,
    uploadProfileImage,
    getAllUsers,
    getFreelancersByCategory,
    getAllFreelancers
} = require('../controllers/userControllers');

const {
    authMiddleware,
    roleMiddleware
} = require('../middleware/authMiddleware');

const upload = require('../middleware/uploadMiddleware');

// Get logged-in user's profile
router.get('/myprofile', authMiddleware, getMyProfile);

// Update logged-in user's profile
router.put('/updateprofile', authMiddleware, updateProfile);

// Upload profile image
router.post(
    '/upload-profile-image',
    authMiddleware,
    upload.single('profileImage'),
    uploadProfileImage
);

// Get all users (admin only)
router.get(
    '/all',
    authMiddleware,
    roleMiddleware('admin'),
    getAllUsers
);

// Get freelancers by category (public)
router.get('/freelancers/category', getFreelancersByCategory);

// Get all freelancers (logged-in users)
router.get(
    '/freelancers/all',
    // authMiddleware,
    getAllFreelancers
);

// Get a particular user's public profile
router.get('/:id', getUserProfile);

module.exports = router;
