const Review = require('../models/Review');
const Project = require('../models/Project');
const Proposal = require('../models/Proposal');
const mongoose = require('mongoose');

// CREATE REVIEW
const createReview = async (req, res) => {
    try {
        const { project, reviewedUser, rating, comment } = req.body;

        if (!project || !reviewedUser || !rating || !comment) {
            return res.status(400).json({
                message: "Please fill all review details"
            });
        }

        if (
            !mongoose.isValidObjectId(project) ||
            !mongoose.isValidObjectId(reviewedUser)
        ) {
            return res.status(400).json({
                message: "Invalid project or user ID"
            });
        }

        if (!Number.isInteger(Number(rating)) ||
            Number(rating) < 1 || Number(rating) > 5) {
            return res.status(400).json({
                message: "Rating must be between 1 and 5"
            });
        }

        if (req.user.id === reviewedUser) {
            return res.status(400).json({
                message: "You cannot review yourself"
            });
        }

        const projectData = await Project.findById(project);

        if (!projectData) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        if (projectData.status !== 'completed') {
            return res.status(400).json({
                message: "Only completed projects can be reviewed"
            });
        }

        // Check whether the reviewer is the client
        // or the accepted freelancer
        const isClient =
            projectData.client.toString() === req.user.id;

        const acceptedProposal = await Proposal.findOne({
            project,
            freelancer: isClient ? reviewedUser : req.user.id,
            status: 'accepted'
        });

        if (!acceptedProposal) {
            return res.status(403).json({
                message: "You are not eligible to review this project"
            });
        }

        // Check whether the reviewed user is the other participant
        if (isClient) {
            if (acceptedProposal.freelancer.toString() !== reviewedUser) {
                return res.status(403).json({
                    message: "Invalid review recipient"
                });
            }
        } else {
            if (projectData.client.toString() !== reviewedUser) {
                return res.status(403).json({
                    message: "Invalid review recipient"
                });
            }
        }

        // Prevent duplicate reviews
        const existingReview = await Review.findOne({
            project,
            reviewer: req.user.id
        });

        if (existingReview) {
            return res.status(400).json({
                message: "You have already reviewed this project"
            });
        }

        const review = await Review.create({
            project,
            reviewer: req.user.id,
            reviewedUser,
            rating,
            comment
        });

        res.status(201).json({
            message: "Review submitted successfully",
            review
        });

    } catch (error) {
        res.status(500).json({
            message: "Error submitting review",
            error: error.message
        });
    }
};


// GET REVIEWS RECEIVED BY A USER
const getUserReviews = async (req, res) => {
    try {
        const { userId } = req.params;

        if (!mongoose.isValidObjectId(userId)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        const reviews = await Review.find({
            reviewedUser: userId
        })
        .populate('reviewer', 'name profileImage role')
        .populate('project', 'title')
        .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Reviews fetched successfully",
            reviews
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching reviews",
            error: error.message
        });
    }
};


// GET AVERAGE RATING OF USER
const getUserRating = async (req, res) => {
    try {
        const { userId } = req.params;

        if (!mongoose.isValidObjectId(userId)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        const result = await Review.aggregate([
            {
                $match: {
                    reviewedUser: new mongoose.Types.ObjectId(userId)
                }
            },
            {
                $group: {
                    _id: null,
                    averageRating: { $avg: '$rating' },
                    totalReviews: { $sum: 1 }
                }
            }
        ]);

        res.status(200).json({
            averageRating: result[0]?.averageRating || 0,
            totalReviews: result[0]?.totalReviews || 0
        });

    } catch (error) {
        res.status(500).json({
            message: "Error calculating rating",
            error: error.message
        });
    }
};


module.exports = {
    createReview,
    getUserReviews,
    getUserRating
};
