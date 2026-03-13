const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String },
    liveLink: { type: String },
    githubLink: { type: String }
});

const portfolioSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    // Personal Info
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    aboutMe: { type: String },
    skills: [{ type: String }],
    education: { type: String },
    experience: { type: String },
    linkedin: { type: String },
    github: { type: String },

    // Advanced Features
    projects: [projectSchema], // Replaces flat string
    template: { type: String, default: 'modern' },
    themeColor: { type: String, default: '#6366f1' },
    fontFamily: { type: String, default: 'Inter' },
    seoTitle: { type: String },
    seoDescription: { type: String }
}, { timestamps: true });

const Portfolio = mongoose.model('Portfolio', portfolioSchema);
module.exports = Portfolio;
