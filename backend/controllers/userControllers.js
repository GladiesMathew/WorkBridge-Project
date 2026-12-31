
const User = require('../models/User');
const Review = require('../models/Review');


// GET LOGGED-IN USER PROFILE
const getMyProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Profile fetched successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching profile",
            error: error.message
        });
    }
};


// GET PARTICULAR USER PROFILE
const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .select('name role profileImage skills bio createdAt');

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User profile fetched successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching user profile",
            error: error.message
        });
    }
};


// UPDATE USER PROFILE
const updateProfile = async (req, res) => {
    try {
        const {
            name,
            professionalTitle,
            experience,
            education,
            skills,
            bio,
            portfolioUrl,
            githubUrl,
            linkedinUrl
        } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        user.name = name || user.name;
        user.professionalTitle = professionalTitle;
        user.experience = experience;
        user.education = education;
        user.skills = skills || user.skills;
        user.bio = bio;
        user.portfolioUrl = portfolioUrl;
        user.githubUrl = githubUrl;
        user.linkedinUrl = linkedinUrl;

        await user.save();

        res.status(200).json({
            message: "Profile updated successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating profile",
            error: error.message
        });
    }
};


// UPLOAD PROFILE IMAGE
const uploadProfileImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload an image"
            });
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        user.profileImage = `/uploads/${req.file.filename}`;

        await user.save();

        res.status(200).json({
            message: "Profile image uploaded successfully",
            profileImage: user.profileImage,
            user
        });

    } catch (error) {
        res.status(500).json({
            message: "Error uploading profile image",
            error: error.message
        });
    }
};


// GET FREELANCERS BY CATEGORY
const getFreelancersByCategory = async (req, res) => {
    try {
        const { category } = req.query;

        if (!category) {
            return res.status(400).json({
                message: "Category is required"
            });
        }

        const categoryKeywords = {
            "Web Development": [
                "web development",
                "web developer",
                "react",
                "javascript",
                "html",
                "css",
                "node.js",
                "nodejs",
                "express",
                "mongodb",
                "mern",
                "frontend",
                "backend"
            ],

            "Mobile Development": [
                "mobile development",
                "mobile developer",
                "react native",
                "android",
                "ios",
                "flutter",
                "kotlin",
                "swift",
                "mobile app"
            ],

            "Graphic Design": [
                "graphic design",
                "graphic designer",
                "photoshop",
                "illustrator",
                "canva",
                "logo design"
            ],

            "Content Writing": [
                "content writing",
                "content writer",
                "blogging",
                "seo",
                "copywriting",
                "article writing"
            ],

            "Digital Marketing": [
                "digital marketing",
                "social media",
                "seo",
                "marketing",
                "advertising"
            ],

            "Data Entry": [
                "data entry",
                "data processing",
                "excel",
                "typing",
                "documentation"
            ]
        };

        // Find matching category
        const matchedCategory = Object.keys(categoryKeywords).find(
            item => item.toLowerCase() === category.trim().toLowerCase()
        );

        const keywords = matchedCategory
            ? categoryKeywords[matchedCategory]
            : [category.trim()];

        // Create separate search conditions for skills and title
        const searchConditions = [];

        keywords.forEach(keyword => {

            const escapedKeyword = keyword.replace(
                /[.*+?^${}()|[\]\\]/g,
                '\\$&'
            );

            searchConditions.push({
                skills: {
                    $regex: escapedKeyword,
                    $options: "i"
                }
            });

            searchConditions.push({
                professionalTitle: {
                    $regex: escapedKeyword,
                    $options: "i"
                }
            });
        });

        const freelancers = await User.find({
            role: "freelancer",
            isBlocked: false,
            $or: searchConditions
        })
        .select(
            "name profileImage professionalTitle experience education skills bio createdAt"
        )
        .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Freelancers fetched successfully",
            count: freelancers.length,
            freelancers
        });

    } catch (error) {
        console.error("Category freelancer error:", error);

        res.status(500).json({
            message: "Error fetching freelancers",
            error: error.message
        });
    }
};


// GET ALL USERS (ADMIN)
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
            .select('-password')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Users fetched successfully",
            count: users.length,
            users
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching users",
            error: error.message
        });
    }
};


// GET ALL FREELANCERS WITH RATINGS
const getAllFreelancers = async (req, res) => {
    try {
        const freelancers = await User.find({
            role: "freelancer",
            isBlocked: false
        })
        .select(
            "name profileImage professionalTitle experience education skills bio portfolioUrl githubUrl linkedinUrl createdAt"
        )
        .sort({ createdAt: -1 });

        // Calculate average ratings and total reviews
        const ratings = await Review.aggregate([
            {
                $group: {
                    _id: "$reviewedUser",
                    averageRating: {
                        $avg: "$rating"
                    },
                    totalReviews: {
                        $sum: 1
                    }
                }
            }
        ]);

        // Attach ratings to freelancers
        const freelancersWithRatings = freelancers.map((freelancer) => {

            const rating = ratings.find(
                (item) =>
                    item._id.toString() === freelancer._id.toString()
            );

            return {
                ...freelancer.toObject(),

                averageRating: rating
                    ? Number(rating.averageRating.toFixed(1))
                    : 0,

                totalReviews: rating
                    ? rating.totalReviews
                    : 0
            };
        });

        res.status(200).json({
            message: "Freelancers fetched successfully",
            count: freelancersWithRatings.length,
            freelancers: freelancersWithRatings
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching freelancers",
            error: error.message
        });
    }
};


module.exports = {
    getMyProfile,
    getUserProfile,
    updateProfile,
    uploadProfileImage,
    getAllUsers,
    getFreelancersByCategory,
    getAllFreelancers
};
