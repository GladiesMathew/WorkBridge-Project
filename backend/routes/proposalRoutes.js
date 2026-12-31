
const express = require('express');
const router = express.Router();

const {
    submitProposal,
    getMyProposals,
    getProjectProposals,
    acceptProposal,
    rejectProposal,
    submitProjectDelivery
} = require('../controllers/proposalControllers');

const {
    authMiddleware,
    roleMiddleware
} = require('../middleware/authMiddleware');

// Submit proposal (freelancer only)
router.post(
    '/',
    authMiddleware,
    roleMiddleware('freelancer'),
    submitProposal
);

// Get my proposals
router.get(
    '/myproposals',
    authMiddleware,
    roleMiddleware('freelancer'),
    getMyProposals
);

// Get proposals for a project (client only)
router.get(
    '/project/:projectId',
    authMiddleware,
    roleMiddleware('client'),
    getProjectProposals
);

// Accept proposal
router.put(
    '/accept/:id',
    authMiddleware,
    roleMiddleware('client'),
    acceptProposal
);

// Reject proposal
router.put(
    '/reject/:id',
    authMiddleware,
    roleMiddleware('client'),
    rejectProposal
);

// Submit project delivery (freelancer only)
router.put(
    '/delivery/:id',
    authMiddleware,
    roleMiddleware('freelancer'),
    submitProjectDelivery
);

module.exports = router;
