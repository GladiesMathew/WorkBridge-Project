
const express = require('express');
const router = express.Router();

const {
    authMiddleware,
    roleMiddleware
} = require('../middleware/authMiddleware');



const {
    getAdminStats,
    toggleUserBlock,
    deleteUser,
    getAllProjects,
    deleteProject,
    getAllProposals,
    deleteProposal,
    getAllReviews,
deleteReview
} = require('../controllers/adminController');



// Admin Dashboard Statistics
router.get(
    '/stats',
    authMiddleware,
    roleMiddleware('admin'),
    getAdminStats

);
// Block / Unblock User
router.put(
    '/users/:id/block',
    authMiddleware,
    roleMiddleware('admin'),
    toggleUserBlock
);

// Delete User
router.delete(
    '/users/:id',
    authMiddleware,
    roleMiddleware('admin'),
    deleteUser
);


// Get All Projects
router.get(
    '/projects',
    authMiddleware,
    roleMiddleware('admin'),
    getAllProjects
);

// Delete Project
router.delete(
    '/projects/:id',
    authMiddleware,
    roleMiddleware('admin'),
    deleteProject
);


// Get All Proposals
router.get(
    '/proposals',
    authMiddleware,
    roleMiddleware('admin'),
    getAllProposals
);

// Delete Proposal
router.delete(
    '/proposals/:id',
    authMiddleware,
    roleMiddleware('admin'),
    deleteProposal
);

// ADMIN REVIEW ROUTES
router.get(
    '/reviews',
    authMiddleware,
    roleMiddleware('admin'),
    getAllReviews
);

router.delete(
    '/reviews/:id',
    authMiddleware,
    roleMiddleware('admin'),
    deleteReview
);

module.exports = router;
