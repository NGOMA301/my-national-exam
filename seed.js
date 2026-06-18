// Seed script to create initial data: admin user, sample customers, vehicles
const connectDB = require('./config/db');
const User = require('./models/User');
const Customer = require('./models/Customer');
const Vehicle = require('./models/Vehicle');
const Reservation = require('./models/ReservationRental');

const run = async () => {
    await connectDB();
    // Clear collections (CAUTION: for development only)
    await User.deleteMany({});
    await Customer.deleteMany({});
    await Vehicle.deleteMany({});
    await Reservation.deleteMany({});

    const admin = new User({ username: 'admin', password: 'admin123', role: 'admin' });
    await admin.save();

    const cust1 = new Customer({ fullName: 'Benjamin Ngoma', nationalId: '123456789', phone: '0788000000', email: 'benjamin@joke.com', address: 'Huye' });
    await cust1.save();

    const vehicle1 = new Vehicle({ plateNumber: 'RAB 123A', brand: 'Toyota', model: 'Corolla', year: 2018, vehicleType: 'Sedan', purchasePrice: 15000, status: 'available' });
    await vehicle1.save();

    const reservation = new Reservation({
        reservationDate: new Date(),
        startDate: new Date(),
        endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3),
        reservationStatus: 'confirmed',
        rentalDate: new Date(),
        returnDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3),
        rentalFee: 150,
        rentalStatus: 'ongoing',
        customer: cust1._id,
        vehicle: vehicle1._id,
        recordedBy: admin._id
    });
    await reservation.save();

    console.log('Seed complete');
    process.exit(0);
};

run().catch(err => { console.error(err); process.exit(1); });
