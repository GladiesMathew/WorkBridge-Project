
const mongoose = require('mongoose');

const proposalSchema = new mongoose.Schema({

    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true
    },

    freelancer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    coverLetter: {
        type: String,
        required: true
    },

    proposedBudget: {
        type: Number,
        required: true
    },

    deliveryTime: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ['pending', 'accepted', 'rejected'],
        default: 'pending'
    },

    // PROJECT DELIVERY DETAILS
    liveDemoUrl: {
        type: String,
        default: ''
    },

    deliveryDescription: {
        type: String,
        default: ''
    },

    deliverySubmitted: {
        type: Boolean,
        default: false
    }

}, { timestamps: true });

const Proposal = mongoose.model('Proposal', proposalSchema);

module.exports = Proposal;
