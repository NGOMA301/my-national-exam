// Customer schema
const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    nationalId: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    email: { type: String },
    address: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Customer', CustomerSchema);
