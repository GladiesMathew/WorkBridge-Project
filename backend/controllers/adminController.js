const User = require('../models/User');
const Project = require('../models/Project');
const Proposal = require('../models/Proposal');
const Review = require('../models/Review');

// Get Admin Dashboard Statistics

const getAdminStats = async (req, res) => {
    try {
        const [
            totalUsers,
            totalClients,
            totalFreelancers,
            totalProjects,
            totalProposals,
            totalReviews,
            openProjects,
            inProgressProjects,
            completedProjects,
            cancelledProjects,
            pendingProposals,
            acceptedProposals,
            rejectedProposals
        ] = await Promise.all([

            User.countDocuments(),

            User.countDocuments({
                role: 'client'
            }),

            User.countDocuments({
                role: 'freelancer'
            }),

            Project.countDocuments(),

            Proposal.countDocuments(),

            Review.countDocuments(),

            Project.countDocuments({
                status: 'open'
            }),

            Project.countDocuments({
                status: 'in-progress'
            }),

            Project.countDocuments({
                status: 'completed'
            }),

            Project.countDocuments({
                status: 'cancelled'
            }),

            Proposal.countDocuments({
                status: 'pending'
            }),

            Proposal.countDocuments({
                status: 'accepted'
            }),

            Proposal.countDocuments({
                status: 'rejected'
            })
        ]);

        res.status(200).json({
            totalUsers,
            totalClients,
            totalFreelancers,
            totalProjects,
            totalProposals,
            totalReviews,

            projectStats: {
                openProjects,
                inProgressProjects,
                completedProjects,
                cancelledProjects
            },

            proposalStats: {
                pendingProposals,
                acceptedProposals,
                rejectedProposals
            }
        });

    } catch (error) {
        console.error("Admin statistics error:", error);

        res.status(500).json({
            message: "Failed to fetch admin statistics",
            error: error.message
        });
    }
};

// Block / Unblock User
const toggleUserBlock = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Prevent admin account from being blocked
        if (user.role === 'admin') {
            return res.status(403).json({
                message: "Admin account cannot be blocked"
            });
        }

        // Toggle block status
        user.isBlocked = !user.isBlocked;

        await user.save();

        res.status(200).json({
            message: user.isBlocked
                ? "User blocked successfully"
                : "User unblocked successfully",
            isBlocked: user.isBlocked
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update user status",
            error: error.message
        });
    }
};

// DELETE USER
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate user ID
        if (!require('mongoose').Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        // Find user
        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Prevent admin deletion
        if (user.role === 'admin') {
            return res.status(403).json({
                message: "Admin account cannot be deleted"
            });
        }

        // Find projects created by this client
        let projectIds = [];

        if (user.role === 'client') {
            const projects = await Project.find({
                client: id
            }).select('_id');

            projectIds = projects.map(project => project._id);
        }

        // Delete related proposals
        await Proposal.deleteMany({
            $or: [
                { freelancer: id },
                { project: { $in: projectIds } }
            ]
        });

        // Delete related reviews
        await Review.deleteMany({
            $or: [
                { reviewer: id },
                { reviewedUser: id },
                { project: { $in: projectIds } }
            ]
        });

        // Delete client's projects
        if (user.role === 'client') {
            await Project.deleteMany({
                client: id
            });
        }

        // Delete user
        await User.findByIdAndDelete(id);

        res.status(200).json({
            message: "User and related data deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete user",
            error: error.message
        });
    }
};


// GET ALL PROJECTS (ADMIN)
const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find()
            .populate('client', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Projects fetched successfully",
            projects
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch projects",
            error: error.message
        });
    }
};

// DELETE PROJECT (ADMIN)
const deleteProject = async (req, res) => {
    try {
        const { id } = req.params;

        if (!require('mongoose').Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid project ID"
            });
        }

        const project = await Project.findById(id);

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        // Delete related proposals
        await Proposal.deleteMany({
            project: id
        });

        // Delete related reviews
        await Review.deleteMany({
            project: id
        });

        // Delete project
        await Project.findByIdAndDelete(id);

        res.status(200).json({
            message: "Project and related data deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete project",
            error: error.message
        });
    }
};


// GET ALL PROPOSALS (ADMIN)
const getAllProposals = async (req, res) => {
    try {
        const proposals = await Proposal.find()
            .populate('freelancer', 'name email profileImage')
            .populate('project', 'title category budget status')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Proposals fetched successfully",
            proposals
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch proposals",
            error: error.message
        });
    }
};

// DELETE PROPOSAL (ADMIN)
const deleteProposal = async (req, res) => {
    try {
        const { id } = req.params;

        if (!require('mongoose').Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid proposal ID"
            });
        }

        const proposal = await Proposal.findById(id);

        if (!proposal) {
            return res.status(404).json({
                message: "Proposal not found"
            });
        }

        await Proposal.findByIdAndDelete(id);

        res.status(200).json({
            message: "Proposal deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete proposal",
            error: error.message
        });
    }
};


// GET ALL REVIEWS (ADMIN)
const getAllReviews = async (req, res) => {
    try {
        const reviews = await Review.find()
            .populate('reviewer', 'name email')
            .populate('reviewedUser', 'name email')
            .populate('project', 'title')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Reviews fetched successfully",
            reviews
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch reviews",
            error: error.message
        });
    }
};


// DELETE REVIEW (ADMIN)
const deleteReview = async (req, res) => {
    try {
        const { id } = req.params;

        if (!require('mongoose').Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid review ID"
            });
        }

        const review = await Review.findById(id);

        if (!review) {
            return res.status(404).json({
                message: "Review not found"
            });
        }

        await Review.findByIdAndDelete(id);

        res.status(200).json({
            message: "Review deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete review",
            error: error.message
        });
    }
};
module.exports = {
    getAdminStats,
    toggleUserBlock,
    deleteUser,
    getAllProjects,
    deleteProject,
    getAllProposals,
    deleteProposal,
    getAllReviews,
    deleteReview
};
