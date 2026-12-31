const Project = require('../models/Project');
const Proposal = require('../models/Proposal');
const mongoose = require('mongoose');


// 1. CREATE PROJECT
const createProject = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            skills,
            budget,
            deadline
        } = req.body;

        if (!title || !description || !category ||
            !skills || !budget || !deadline) {
            return res.status(400).json({
                message: "Please fill all project details"
            });
        }

        if (!Array.isArray(skills) || skills.length === 0) {
            return res.status(400).json({
                message: "Please provide project skills"
            });
        }

        if (!Number.isFinite(Number(budget)) || Number(budget) <= 0) {
            return res.status(400).json({
                message: "Budget must be greater than zero"
            });
        }

        if (isNaN(new Date(deadline).getTime()) ||
            new Date(deadline) <= new Date()) {
            return res.status(400).json({
                message: "Please provide a valid future deadline"
            });
        }

        const project = await Project.create({
            title,
            description,
            category,
            skills,
            budget,
            deadline,
            client: req.user.id
        });

        res.status(201).json({
            message: "Project created successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating project",
            error: error.message
        });
    }
};



// 2. GET ALL OPEN PROJECTS WITH SEARCH AND FILTERS
const getAllProjects = async (req, res) => {
    try {
        const {
            search,
            category,
            skills,
            minBudget,
            maxBudget
        } = req.query;

        // Only open projects
        let filter = {
            status: 'open'
        };

        // Search by title or description
        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        // Category filter
        if (category && category !== 'All') {
            filter.category = {
                $regex: `^${category}$`,
                $options: 'i'
            };
        }

        // Skills filter
        if (skills) {
            const skillsArray = skills.split(',').map(skill => skill.trim());

            filter.skills = {
                $in: skillsArray.map(skill => new RegExp(skill, 'i'))
            };
        }

        // Budget validation and filter
        if (minBudget !== undefined || maxBudget !== undefined) {
            filter.budget = {};

            if (minBudget !== undefined) {
                if (!Number.isFinite(Number(minBudget)) || Number(minBudget) < 0) {
                    return res.status(400).json({
                        message: "Invalid minimum budget"
                    });
                }

                filter.budget.$gte = Number(minBudget);
            }

            if (maxBudget !== undefined) {
                if (!Number.isFinite(Number(maxBudget)) || Number(maxBudget) < 0) {
                    return res.status(400).json({
                        message: "Invalid maximum budget"
                    });
                }

                filter.budget.$lte = Number(maxBudget);
            }

            if (
                minBudget !== undefined &&
                maxBudget !== undefined &&
                Number(minBudget) > Number(maxBudget)
            ) {
                return res.status(400).json({
                    message: "Minimum budget cannot exceed maximum budget"
                });
            }
        }

        const projects = await Project.find(filter)
            .populate('client', 'name profileImage')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Projects fetched successfully",
            totalProjects: projects.length,
            projects
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching projects",
            error: error.message
        });
    }
};


// 3. GET SINGLE PROJECT
const getProjectById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid project ID"
            });
        }

        const project = await Project.findById(id)
            .populate('client', 'name profileImage bio');

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({
            message: "Project fetched successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching project",
            error: error.message
        });
    }
};


// 4. GET MY PROJECTS (CLIENT)
const getMyProjects = async (req, res) => {
    try {
        const projects = await Project.find({
            client: req.user.id
        })
        .sort({ createdAt: -1 })
        .lean();

        const projectsWithDelivery = await Promise.all(
            projects.map(async (project) => {

                const acceptedProposal = await Proposal.findOne({
                    project: project._id,
                    status: 'accepted'
                })
                .select('deliverySubmitted liveDemoUrl deliveryDescription')
                .lean();

                return {
                    ...project,
                    deliverySubmitted: acceptedProposal
                        ? acceptedProposal.deliverySubmitted
                        : false,
                    liveDemoUrl: acceptedProposal
                        ? acceptedProposal.liveDemoUrl
                        : '',
                    deliveryDescription: acceptedProposal
                        ? acceptedProposal.deliveryDescription
                        : ''
                };
            })
        );

        res.status(200).json({
            message: "Your projects fetched successfully",
            projects: projectsWithDelivery
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching your projects",
            error: error.message
        });
    }
};

// 5. UPDATE PROJECT
const updateProject = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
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

        // Check project ownership
        if (project.client.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You are not authorized to update this project"
            });
        }

        // Only open projects can be updated
        if (project.status !== 'open') {
            return res.status(400).json({
                message: "Only open projects can be updated"
            });
        }

        const {
            title,
            description,
            category,
            skills,
            budget,
            deadline
        } = req.body;

        if (title !== undefined) project.title = title;
        if (description !== undefined) project.description = description;
        if (category !== undefined) project.category = category;

        if (skills !== undefined) {
            if (!Array.isArray(skills) || skills.length === 0) {
                return res.status(400).json({
                    message: "Please provide valid project skills"
                });
            }
            project.skills = skills;
        }

        if (budget !== undefined) {
            if (!Number.isFinite(Number(budget)) || Number(budget) <= 0) {
                return res.status(400).json({
                    message: "Budget must be greater than zero"
                });
            }
            project.budget = budget;
        }

        if (deadline !== undefined) {
            if (isNaN(new Date(deadline).getTime()) ||
                new Date(deadline) <= new Date()) {
                return res.status(400).json({
                    message: "Please provide a valid future deadline"
                });
            }
            project.deadline = deadline;
        }

        await project.save();

        res.status(200).json({
            message: "Project updated successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating project",
            error: error.message
        });
    }
};


// 6. DELETE PROJECT
const deleteProject = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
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

        // Check project ownership
        if (project.client.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You are not authorized to delete this project"
            });
        }

        if (project.status === 'in-progress' ||
            project.status === 'completed') {
            return res.status(400).json({
                message: "Cannot delete an in-progress or completed project"
            });
        }

        await Project.findByIdAndDelete(id);

        // Remove proposals related to this project
        await Proposal.deleteMany({ project: id });

        res.status(200).json({
            message: "Project deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting project",
            error: error.message
        });
    }
};


 // 7. COMPLETE PROJECT (CLIENT)
const completeProject = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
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

        // Check project ownership
        if (project.client.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You are not authorized to complete this project"
            });
        }

        if (project.status !== 'in-progress') {
            return res.status(400).json({
                message: "Only in-progress projects can be completed"
            });
        }

        // Check accepted proposal and submitted delivery
        const acceptedProposal = await Proposal.findOne({
            project: id,
            status: 'accepted',
            deliverySubmitted: true
        });

        if (!acceptedProposal) {
            return res.status(400).json({
                message: "Freelancer must submit project delivery before completion"
            });
        }

        // Complete project
        project.status = 'completed';

        await project.save();

        res.status(200).json({
            message: "Project completed successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            message: "Error completing project",
            error: error.message
        });
    }
};


// EXPORT ALL FUNCTIONS
module.exports = {
    createProject,
    getAllProjects,
    getProjectById,
    getMyProjects,
    updateProject,
    deleteProject,
    completeProject
};

