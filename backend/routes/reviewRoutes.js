const express = require('express');
const router = express.Router();

const {
    createReview,
    getUserReviews,
    getUserRating
} = require('../controllers/reviewControllers');

const { authMiddleware } = require('../middleware/authMiddleware');

// Submit review
router.post('/', authMiddleware, createReview);

// Get reviews received by a user
router.get('/user/:userId', getUserReviews);

// Get user's average rating
router.get('/rating/:userId', getUserRating);

module.exports = router;
