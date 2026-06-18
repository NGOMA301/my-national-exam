const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');
const { requireAuth, requireRole } = require('../middleware/auth');

router.use(requireAuth);

// Create customer
router.post('/', async (req, res) => {
    try {
        const c = new Customer(req.body);
        await c.save();
        res.json(c);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Read all customers with optional search by name or nationalId
router.get('/', async (req, res) => {
    const { q } = req.query;
    const filter = {};
    if (q) filter.$or = [{ fullName: new RegExp(q, 'i') }, { nationalId: new RegExp(q, 'i') }];
    const list = await Customer.find(filter).sort({ createdAt: -1 });
    res.json(list);
});

// Read single
router.get('/:id', async (req, res) => {
    const c = await Customer.findById(req.params.id);
    if (!c) return res.status(404).json({ message: 'Not found' });
    res.json(c);
});

// Update
router.put('/:id', async (req, res) => {
    try {
        const c = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(c);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete
router.delete('/:id', requireRole('admin'), async (req, res) => {
    try {
        await Customer.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
