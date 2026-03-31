const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// @route   GET api/users/recommendations
// @desc    Get friend recommendations based on same college
// @access  Private
router.get('/recommendations', auth, async (req, res) => {
    try {
        const currentUser = await User.findById(req.user.id);
        if (!currentUser) return res.status(404).json({ msg: 'User not found' });
        
        // Find users in the same college, excluding current user and already added friends
        const matchedUsers = await User.find({
            college: currentUser.college,
            _id: { $ne: currentUser._id, $nin: currentUser.friends },
            role: 'student'
        }).select('-password'); // Exclude password from response

        // To make it more relevant, we could sort by common interests in the frontend or here
        // For now, returning users from exactly the same college is a good baseline
        
        res.json(matchedUsers);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/users/:id/friend
// @desc    Add a friend
// @access  Private
router.post('/:id/friend', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        
        // Avoid adding duplicates
        if (!user.friends.includes(req.params.id)) {
            user.friends.push(req.params.id);
            await user.save();
            return res.json({ msg: 'Friend added successfully', friends: user.friends });
        }
        res.status(400).json({ msg: 'Already added as friend' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
