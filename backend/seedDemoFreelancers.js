const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

const User = require('./models/User');

const demoFreelancers = [
    {
        name: 'Alex Thomas',
        email: 'alex.demo@workbridge.com',
        password: 'Demo@123',
        role: 'freelancer',
        isDemo: true,
        professionalTitle: 'MERN Stack Developer',
        experience: '2 Years',
        education: 'B.Tech Computer Science',
        bio: 'Passionate web developer specializing in responsive websites and full-stack applications.',
        skills: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
        portfolioUrl: 'https://example.com/alex-portfolio',
        githubUrl: 'https://github.com',
        linkedinUrl: 'https://linkedin.com'
    },
    {
        name: 'Sarah Williams',
        email: 'sarah.demo@workbridge.com',
        password: 'Demo@123',
        role: 'freelancer',
        isDemo: true,
        professionalTitle: 'Creative Graphic Designer',
        experience: '3 Years',
        education: 'Bachelor of Fine Arts',
        bio: 'Creative designer creating attractive logos, branding materials and modern UI designs.',
        skills: ['Photoshop', 'Illustrator', 'Figma', 'Canva', 'Logo Design'],
        portfolioUrl: 'https://example.com/sarah-portfolio',
        githubUrl: '',
        linkedinUrl: 'https://linkedin.com'
    },
    {
        name: 'John Mathew',
        email: 'john.demo@workbridge.com',
        password: 'Demo@123',
        role: 'freelancer',
        isDemo: true,
        professionalTitle: 'Professional Content Writer',
        experience: '2 Years',
        education: 'BA English Literature',
        bio: 'Experienced writer creating engaging blogs, articles and SEO-friendly website content.',
        skills: ['Content Writing', 'SEO', 'Blogging', 'Copywriting', 'Article Writing'],
        portfolioUrl: 'https://example.com/john-portfolio',
        githubUrl: '',
        linkedinUrl: 'https://linkedin.com'
    },
    {
        name: 'David Joseph',
        email: 'david.demo@workbridge.com',
        password: 'Demo@123',
        role: 'freelancer',
        isDemo: true,
        professionalTitle: 'Mobile App Developer',
        experience: '3 Years',
        education: 'B.Tech Information Technology',
        bio: 'Mobile application developer building user-friendly Android and cross-platform applications.',
        skills: ['React Native', 'Flutter', 'Android', 'Kotlin', 'Mobile App Development'],
        portfolioUrl: 'https://example.com/david-portfolio',
        githubUrl: 'https://github.com',
        linkedinUrl: 'https://linkedin.com'
    },
    {
        name: 'Emma Wilson',
        email: 'emma.demo@workbridge.com',
        password: 'Demo@123',
        role: 'freelancer',
        isDemo: true,
        professionalTitle: 'Digital Marketing Specialist',
        experience: '2 Years',
        education: 'MBA Marketing',
        bio: 'Digital marketing specialist focused on SEO, social media campaigns and online growth.',
        skills: ['SEO', 'Digital Marketing', 'Google Ads', 'Social Media Marketing', 'Email Marketing'],
        portfolioUrl: 'https://example.com/emma-portfolio',
        githubUrl: '',
        linkedinUrl: 'https://linkedin.com'
    },
    {
        name: 'Ryan Thomas',
        email: 'ryan.demo@workbridge.com',
        password: 'Demo@123',
        role: 'freelancer',
        isDemo: true,
        professionalTitle: 'Data Entry Specialist',
        experience: '2 Years',
        education: 'Bachelor of Commerce',
        bio: 'Detail-oriented data entry professional experienced in spreadsheets and data management.',
        skills: ['Data Entry', 'Excel', 'Microsoft Excel', 'Typing', 'Data Processing'],
        portfolioUrl: 'https://example.com/ryan-portfolio',
        githubUrl: '',
        linkedinUrl: 'https://linkedin.com'
    }
];

const seedFreelancers = async () => {
    try {
        if (!process.env.MONGO_URL) {
            throw new Error('MONGO_URL is missing in .env file');
        }

        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database Name:", mongoose.connection.name);
console.log("MongoDB Host:", mongoose.connection.host);

        console.log('MongoDB connected.');

        for (const freelancer of demoFreelancers) {

            const existingUser = await User.findOne({
                email: freelancer.email
            });

            if (existingUser) {
                console.log(`${freelancer.name} already exists. Skipping.`);
                continue;
            }

            const hashedPassword = await bcrypt.hash(
                freelancer.password,
                10
            );

            const newFreelancer = new User({
                ...freelancer,
                password: hashedPassword
            });

            await newFreelancer.save();

            console.log(`${freelancer.name} added successfully.`);
        }

        console.log('All demo freelancers processed successfully.');

    } catch (error) {
        console.error('Seeding error:', error.message);

    } finally {
        await mongoose.disconnect();
        console.log('MongoDB disconnected.');
    }
};

seedFreelancers();
