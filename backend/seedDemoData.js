const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

const User = require('./models/User');
const Project = require('./models/Project');
const Proposal = require('./models/Proposal');
const Review = require('./models/Review');

const demoClients = [
    {
        name: 'Michael Thomas',
        email: 'michael.demo@workbridge.com'
    },
    {
        name: 'Sophia Mathew',
        email: 'sophia.demo@workbridge.com'
    },
    {
        name: 'Daniel Wilson',
        email: 'daniel.demo@workbridge.com'
    },
    {
        name: 'Olivia Joseph',
        email: 'olivia.demo@workbridge.com'
    },
    {
        name: 'James Martin',
        email: 'james.demo@workbridge.com'
    }
];

const demoProjects = [
    {
        title: 'Business Website Development',
        description: 'Need a professional and responsive business website with modern design and contact form.',
        category: 'Web Development',
        skills: ['React', 'JavaScript', 'CSS'],
        budget: 15000,
        freelancerEmail: 'alex.demo@workbridge.com'
    },
    {
        title: 'Company Logo Design',
        description: 'Looking for a creative designer to create a professional logo and brand identity.',
        category: 'Graphic Design',
        skills: ['Photoshop', 'Illustrator', 'Logo Design'],
        budget: 5000,
        freelancerEmail: 'sarah.demo@workbridge.com'
    },
    {
        title: 'SEO Blog Content Writing',
        description: 'Need engaging and SEO-friendly blog articles for a business website.',
        category: 'Content Writing',
        skills: ['SEO', 'Blogging', 'Content Writing'],
        budget: 4000,
        freelancerEmail: 'john.demo@workbridge.com'
    },
    {
        title: 'Mobile Application UI Development',
        description: 'Looking for a developer to build a simple and user-friendly mobile application.',
        category: 'Mobile Development',
        skills: ['React Native', 'Mobile App Development'],
        budget: 20000,
        freelancerEmail: 'david.demo@workbridge.com'
    },
    {
        title: 'Digital Marketing Campaign',
        description: 'Need help with social media marketing and online brand promotion.',
        category: 'Digital Marketing',
        skills: ['SEO', 'Social Media Marketing', 'Google Ads'],
        budget: 8000,
        freelancerEmail: 'emma.demo@workbridge.com'
    }
];

const seedDemoData = async () => {
    try {
        if (!process.env.MONGO_URL) {
            throw new Error('MONGO_URL is missing in .env file');
        }

        await mongoose.connect(process.env.MONGO_URL);

        console.log('Connected to:', mongoose.connection.name);

        // CREATE / REUSE DEMO CLIENTS
        const clients = [];

        const hashedPassword = await bcrypt.hash('Demo@123', 10);

        for (const clientData of demoClients) {
            let client = await User.findOne({
                email: clientData.email
            });

            if (!client) {
                client = await User.create({
                    ...clientData,
                    password: hashedPassword,
                    role: 'client',
                    isDemo: true
                });

                console.log('Client added:', client.name);
            } else {
                console.log('Client already exists:', client.name);
            }

            if (client.role !== 'client') {
                throw new Error(`${client.email} exists but is not a client.`);
            }

            clients.push(client);
        }

        // GET EXISTING DEMO FREELANCERS
        const freelancers = [];

        for (const projectData of demoProjects) {
            const freelancer = await User.findOne({
                email: projectData.freelancerEmail,
                role: 'freelancer'
            });

            if (!freelancer) {
                throw new Error(
                    `Demo freelancer not found: ${projectData.freelancerEmail}`
                );
            }

            freelancers.push(freelancer);
        }

        // CREATE PROJECTS, PROPOSALS AND REVIEWS
        for (let i = 0; i < demoProjects.length; i++) {
            const projectData = demoProjects[i];
            const client = clients[i];
            const freelancer = freelancers[i];

            let project = await Project.findOne({
                title: projectData.title,
                client: client._id
            });

            if (!project) {
                project = await Project.create({
                    title: projectData.title,
                    description: projectData.description,
                    category: projectData.category,
                    skills: projectData.skills,
                    budget: projectData.budget,
                    deadline: new Date(
                        Date.now() + (30 + i * 5) * 24 * 60 * 60 * 1000
                    ),
                    client: client._id,
                    status: 'completed'
                });

                console.log('Project added:', project.title);
            } else {
                console.log('Project already exists:', project.title);
                project.status = 'completed';
                await project.save();
            }

            // CREATE / REUSE PROPOSAL
            let proposal = await Proposal.findOne({
                project: project._id,
                freelancer: freelancer._id
            });

            if (!proposal) {
                proposal = await Proposal.create({
                    project: project._id,
                    freelancer: freelancer._id,
                    coverLetter: `Hello, I am ${freelancer.name}. I have the required skills and experience to complete this project successfully.`,
                    proposedBudget: project.budget,
                    deliveryTime: 7 + i,
                    status: 'accepted',
                    liveDemoUrl: 'https://example.com',
                    deliveryDescription: 'Demo project completed successfully.',
                    deliverySubmitted: true
                });

                console.log('Proposal added for:', project.title);
            } else {
                proposal.status = 'accepted';
                proposal.liveDemoUrl = 'https://example.com';
                proposal.deliveryDescription = 'Demo project completed successfully.';
                proposal.deliverySubmitted = true;
                await proposal.save();

                console.log('Proposal already exists:', project.title);
            }

            // CREATE / REUSE REVIEW
            let review = await Review.findOne({
                project: project._id,
                reviewer: client._id,
                reviewedUser: freelancer._id
            });

            if (!review) {
                await Review.create({
                    project: project._id,
                    reviewer: client._id,
                    reviewedUser: freelancer._id,
                    rating: 5,
                    comment: 'Excellent work! The project was completed successfully and delivered on time.'
                });

                console.log('Review added for:', freelancer.name);
            } else {
                console.log('Review already exists:', project.title);
            }
        }

        console.log('\nDemo dataset processed successfully!');
        console.log('Clients: 5');
        console.log('Projects: 5');
        console.log('Proposals: 5');
        console.log('Reviews: 5');

    } catch (error) {
        console.error('Seeding error:', error.message);

    } finally {
        await mongoose.disconnect();
        console.log('MongoDB disconnected.');
    }
};

seedDemoData();
