const express = require('express');
const router = express.Router();
const Reservation = require('../models/ReservationRental');
const { requireAuth, requireRole } = require('../middleware/auth');

router.use(requireAuth);

// Create reservation/rental record
router.post('/', async (req, res) => {
    try {
        const data = { ...req.body, recordedBy: req.session.user.id }
        const rec = new Reservation(data);
        await rec.save();
        res.json(rec);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// List with optional search by customer nationalId, plateNumber or status
router.get('/', async (req, res) => {
    const { q } = req.query;
    let filter = {};
    if (q) {
        // Simple approach: search joined fields via populate and then filter in-memory
        const results = await Reservation.find().populate('customer').populate('vehicle').populate('recordedBy');
        const filtered = results.filter(r => {
            const s = q.toLowerCase();
            return (
                (r.customer && (r.customer.fullName.toLowerCase().includes(s) || r.customer.nationalId.toLowerCase().includes(s))) ||
                (r.vehicle && (r.vehicle.plateNumber.toLowerCase().includes(s) || r.vehicle.brand.toLowerCase().includes(s))) ||
                (r.reservationStatus && r.reservationStatus.toLowerCase().includes(s)) ||
                (r.rentalStatus && r.rentalStatus.toLowerCase().includes(s))
            );
        });
        return res.json(filtered);
    }
    const list = await Reservation.find().populate('customer').populate('vehicle').populate('recordedBy').sort({ createdAt: -1 });
    res.json(list);
});

// Get single
router.get('/:id', async (req, res) => {
    const r = await Reservation.findById(req.params.id).populate('customer').populate('vehicle').populate('recordedBy');
    if (!r) return res.status(404).json({ message: 'Not found' });
    res.json(r);
});

// Update
router.put('/:id', async (req, res) => {
    try {
        const r = await Reservation.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(r);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete
router.delete('/:id', requireRole('admin'), async (req, res) => {
    try {
        await Reservation.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Report endpoint: consolidated reservation-rental report
router.get('/report/export', async (req, res) => {
    const rows = await Reservation.find().populate('customer').populate('vehicle');
    // Map rows to required report fields
    const report = rows.map(r => ({
        customerFullName: r.customer?.fullName || '',
        customerNationalId: r.customer?.nationalId || '',
        customerPhone: r.customer?.phone || '',
        vehiclePlateNumber: r.vehicle?.plateNumber || '',
        vehicleBrand: r.vehicle?.brand || '',
        vehicleModel: r.vehicle?.model || '',
        vehicleYear: r.vehicle?.year || '',
        vehicleType: r.vehicle?.vehicleType || '',
        reservationDate: r.reservationDate,
        rentalStart: r.startDate,
        rentalEnd: r.endDate,
        reservationStatus: r.reservationStatus,
        rentalDate: r.rentalDate,
        returnDate: r.returnDate,
        rentalFee: r.rentalFee,
        rentalStatus: r.rentalStatus
    }));
    res.json(report);
});

module.exports = router;
