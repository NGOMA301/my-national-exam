// Reservation_Rental schema
const mongoose = require('mongoose');

const ReservationRentalSchema = new mongoose.Schema({
    reservationDate: { type: Date, required: true },
    startDate: { type: Date },
    endDate: { type: Date },
    reservationStatus: { type: String, default: 'pending' }, // pending, confirmed, cancelled
    rentalDate: { type: Date },
    returnDate: { type: Date },
    rentalFee: { type: Number },
    rentalStatus: { type: String, default: 'not_started' }, // not_started, ongoing, completed

    // Relationships (foreign keys)
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
    vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
    recordedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('ReservationRental', ReservationRentalSchema);
