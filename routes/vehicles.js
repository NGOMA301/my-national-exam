const express = require('express');
const router = express.Router();
const Vehicle = require('../models/Vehicle');
const { requireAuth, requireRole } = require('../middleware/auth');

router.use(requireAuth);

// Create vehicle
router.post('/', async (req, res) => {
    try {
        const v = new Vehicle(req.body);
        await v.save();
        res.json(v);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Read all with search by plate, brand, model
router.get('/', async (req, res) => {
    const { q } = req.query;
    const filter = {};
    if (q) filter.$or = [{ plateNumber: new RegExp(q, 'i') }, { brand: new RegExp(q, 'i') }, { model: new RegExp(q, 'i') }];
    const list = await Vehicle.find(filter).sort({ createdAt: -1 });
    res.json(list);
});

// Read one
router.get('/:id', async (req, res) => {
    const v = await Vehicle.findById(req.params.id);
    if (!v) return res.status(404).json({ message: 'Not found' });
    res.json(v);
});

// Update
router.put('/:id', async (req, res) => {
    try {
        const v = await Vehicle.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(v);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete
router.delete('/:id', requireRole('admin'), async (req, res) => {
    try {
        await Vehicle.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
