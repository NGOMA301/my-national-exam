const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Simple session-based login
// POST /api/auth/login { username, password }
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });
        const ok = await user.comparePassword(password);
        if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
        // store minimal user info in session
        req.session.user = { id: user._id, username: user.username, role: user.role };
        res.json({ message: 'Logged in', user: req.session.user });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) return res.status(500).json({ message: 'Logout failed' });
        res.json({ message: 'Logged out' });
    });
});

// GET /api/auth/me
router.get('/me', (req, res) => {
    res.json({ user: req.session.user || null });
});

module.exports = router;
