const express = require('express');
const router = express.Router();
const Portfolio = require('../models/Portfolio');
const { protect } = require('../middleware/auth');

// @route   GET /api/portfolio/:id
// @desc    Get user portfolio by User ID
// @access  Public
router.get('/:userId', async (req, res) => {
    try {
        const portfolio = await Portfolio.findOne({ user: req.params.userId });
        if (portfolio) {
            res.json(portfolio);
        } else {
            res.status(404).json({ message: 'Portfolio not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/portfolio
// @desc    Create or Update user portfolio
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        let portfolio = await Portfolio.findOne({ user: req.user._id });

        if (portfolio) {
            // Update existing
            portfolio = await Portfolio.findOneAndUpdate(
                { user: req.user._id },
                { $set: req.body },
                { new: true }
            );
        } else {
            // Create new
            portfolio = new Portfolio({
                user: req.user._id,
                ...req.body
            });
            await portfolio.save();
        }

        res.status(200).json(portfolio);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
