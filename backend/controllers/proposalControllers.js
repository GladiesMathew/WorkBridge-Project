const Proposal = require('../models/Proposal');
const Project = require('../models/Project');
const mongoose = require('mongoose');

// SUBMIT PROPOSAL (FREELANCER)
const submitProposal = async (req, res) => {
    try {
        const {
            project,
            coverLetter,
            proposedBudget,
            deliveryTime
        } = req.body;

        if (!project || !coverLetter ||
            !proposedBudget || !deliveryTime) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        if (!mongoose.isValidObjectId(project)) {
            return res.status(400).json({
                message: "Invalid project ID"
            });
        }

        if (Number(proposedBudget) <= 0 ||
            Number(deliveryTime) <= 0) {
            return res.status(400).json({
                message: "Enter valid budget and delivery time"
            });
        }

        const projectData = await Project.findById(project);

        if (!projectData) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        if (projectData.status !== 'open') {
            return res.status(400).json({
                message: "This project is not accepting proposals"
            });
        }

        if (projectData.client.toString() === req.user.id) {
            return res.status(403).json({
                message: "You cannot apply for your own project"
            });
        }

        const existingProposal = await Proposal.findOne({
            project,
            freelancer: req.user.id
        });

        if (existingProposal) {
            return res.status(400).json({
                message: "You have already applied for this project"
            });
        }

        const proposal = await Proposal.create({
            project,
            freelancer: req.user.id,
            coverLetter,
            proposedBudget,
            deliveryTime
        });

        res.status(201).json({
            message: "Proposal submitted successfully",
            proposal
        });

    } catch (error) {
        res.status(500).json({
            message: "Proposal submission failed",
            error: error.message
        });
    }
};


// GET MY PROPOSALS (FREELANCER)
const getMyProposals = async (req, res) => {
    try {
        const proposals = await Proposal.find({
            freelancer: req.user.id
        })
        .populate('project', 'title budget status deadline')
        .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Your proposals fetched successfully",
            proposals
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching proposals",
            error: error.message
        });
    }
};


// GET PROPOSALS FOR CLIENT'S PROJECT
const getProjectProposals = async (req, res) => {
    try {
        const { projectId } = req.params;

        if (!mongoose.isValidObjectId(projectId)) {
            return res.status(400).json({
                message: "Invalid project ID"
            });
        }

        const project = await Project.findById(projectId);

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        if (project.client.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You cannot view these proposals"
            });
        }

        const proposals = await Proposal.find({
            project: projectId
        })
        .populate('freelancer', 'name email skills profileImage bio')
        .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Proposals fetched successfully",
            proposals
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching proposals",
            error: error.message
        });
    }
};


// ACCEPT PROPOSAL (CLIENT)
const acceptProposal = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid proposal ID"
            });
        }

        const proposal = await Proposal.findById(id)
            .populate('project');

        if (!proposal) {
            return res.status(404).json({
                message: "Proposal not found"
            });
        }

        const project = proposal.project;

        if (project.client.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You cannot accept this proposal"
            });
        }

        if (proposal.status !== 'pending' ||
            project.status !== 'open') {
            return res.status(400).json({
                message: "This proposal cannot be accepted"
            });
        }

        proposal.status = 'accepted';
        await proposal.save();

        project.status = 'in-progress';
        await project.save();

        await Proposal.updateMany(
            {
                project: project._id,
                _id: { $ne: proposal._id },
                status: 'pending'
            },
            {
                $set: { status: 'rejected' }
            }
        );

        res.status(200).json({
            message: "Proposal accepted successfully",
            proposal
        });

    } catch (error) {
        res.status(500).json({
            message: "Error accepting proposal",
            error: error.message
        });
    }
};


// REJECT PROPOSAL (CLIENT)
const rejectProposal = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid proposal ID"
            });
        }

        const proposal = await Proposal.findById(id)
            .populate('project');

        if (!proposal) {
            return res.status(404).json({
                message: "Proposal not found"
            });
        }

        if (proposal.project.client.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You cannot reject this proposal"
            });
        }

        if (proposal.status !== 'pending' ||
            proposal.project.status !== 'open') {
            return res.status(400).json({
                message: "This proposal cannot be rejected"
            });
        }

        proposal.status = 'rejected';
        await proposal.save();

        res.status(200).json({
            message: "Proposal rejected successfully",
            proposal
        });

    } catch (error) {
        res.status(500).json({
            message: "Error rejecting proposal",
            error: error.message
        });
    }
};


// SUBMIT PROJECT DELIVERY (FREELANCER)
const submitProjectDelivery = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            liveDemoUrl,
            deliveryDescription
        } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid proposal ID"
            });
        }

        if (!liveDemoUrl || !deliveryDescription) {
            return res.status(400).json({
                message: "Live Demo URL and delivery description are required"
            });
        }

        // Validate Live Demo URL
        let parsedUrl;

        try {
            parsedUrl = new URL(liveDemoUrl);
        } catch {
            return res.status(400).json({
                message: "Please enter a valid Live Demo URL"
            });
        }

        if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
            return res.status(400).json({
                message: "Only HTTP or HTTPS URLs are allowed"
            });
        }

        const proposal = await Proposal.findById(id);

        if (!proposal) {
            return res.status(404).json({
                message: "Proposal not found"
            });
        }

        // Check freelancer ownership
        if (proposal.freelancer.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You cannot submit delivery for this proposal"
            });
        }

        // Only accepted proposals can submit delivery
        if (proposal.status !== 'accepted') {
            return res.status(400).json({
                message: "Only accepted proposals can submit delivery"
            });
        }

        const project = await Project.findById(proposal.project);

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        if (project.status !== 'in-progress') {
            return res.status(400).json({
                message: "This project is not in progress"
            });
        }

        if (proposal.deliverySubmitted) {
            return res.status(400).json({
                message: "Delivery has already been submitted"
            });
        }

        // Save delivery details
        proposal.liveDemoUrl = parsedUrl.toString();
        proposal.deliveryDescription = deliveryDescription;
        proposal.deliverySubmitted = true;

        await proposal.save();

        res.status(200).json({
            message: "Project delivery submitted successfully",
            proposal
        });

    } catch (error) {
        res.status(500).json({
            message: "Error submitting project delivery",
            error: error.message
        });
    }
};


module.exports = {
    submitProposal,
    getMyProposals,
    getProjectProposals,
    acceptProposal,
    rejectProposal,
    submitProjectDelivery
};
