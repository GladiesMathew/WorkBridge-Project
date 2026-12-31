const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    skills: {
        type: [String],
        required: true
    },

    budget: {
        type: Number,
        required: true
    },

    deadline: {
        type: Date,
        required: true
    },

    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    status: {
        type: String,
        enum: ['open', 'in-progress', 'completed', 'cancelled'],
        default: 'open'
    }

}, { timestamps: true });

const Project = mongoose.model('Project', projectSchema);

module.exports = Project;
