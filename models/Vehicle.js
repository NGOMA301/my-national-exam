// Vehicle schema
const mongoose = require('mongoose');

const VehicleSchema = new mongoose.Schema({
    plateNumber: { type: String, required: true, unique: true },
    brand: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number },
    vehicleType: { type: String },
    purchasePrice: { type: Number },
    status: { type: String, default: 'available' } // available, reserved, rented, maintenance
}, { timestamps: true });

module.exports = mongoose.model('Vehicle', VehicleSchema);
