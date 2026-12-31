
const express = require('express');
const router = express.Router();

const {
    createProject,
    getAllProjects,
    getProjectById,
    getMyProjects,
    updateProject,
    deleteProject,
    completeProject
} = require('../controllers/projectControllers');

const {
    authMiddleware,
    roleMiddleware
} = require('../middleware/authMiddleware');

// Get all open projects
router.get('/', getAllProjects);

// Get client's projects
router.get(
    '/myprojects',
    authMiddleware,
    roleMiddleware('client'),
    getMyProjects
);

// Create project
router.post(
    '/',
    authMiddleware,
    roleMiddleware('client'),
    createProject
);

// Complete project
router.put(
    '/complete/:id',
    authMiddleware,
    roleMiddleware('client'),
    completeProject
);

// Update project
router.put(
    '/:id',
    authMiddleware,
    roleMiddleware('client'),
    updateProject
);

// Delete project
router.delete(
    '/:id',
    authMiddleware,
    roleMiddleware('client'),
    deleteProject
);

// Get single project
router.get('/:id', getProjectById);

module.exports = router;
