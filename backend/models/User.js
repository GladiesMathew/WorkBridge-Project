
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ['admin', 'client', 'freelancer'],
        default: 'freelancer'
    },

    isBlocked: {
        type: Boolean,
        default: false
    },

    profileImage: {
        type: String,
        default: ''
    },

    skills: {
        type: [String],
        default: []
    },

    bio: {
        type: String,
        default: ''
    },

    // Additional Freelancer Profile Details
    professionalTitle: {
        type: String,
        default: ''
    },

    experience: {
        type: String,
        default: ''
    },

    education: {
        type: String,
        default: ''
    },

    portfolioUrl: {
        type: String,
        default: ''
    },

    githubUrl: {
        type: String,
        default: ''
    },

    linkedinUrl: {
        type: String,
        default: ''
    },

    isDemo: {
        type: Boolean,
        default: false
    }

}, { timestamps: true });

const User = mongoose.model('User', userSchema);

module.exports = User;
