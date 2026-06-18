const PREFIX = "vrs_";

export const STORAGE_KEYS = {
  customers: `${PREFIX}customers`,
  vehicles: `${PREFIX}vehicles`,
  reservations: `${PREFIX}reservations`,
  offlineUser: `${PREFIX}offline_user`,
  offlineMode: `${PREFIX}offline_mode`,
};

export const generateId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `local-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
};

export const getCollection = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const setCollection = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const getOfflineUser = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.offlineUser);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setOfflineUser = (user) => {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.offlineUser, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.offlineUser);
  }
};

export const isOfflineMode = () =>
  localStorage.getItem(STORAGE_KEYS.offlineMode) === "true";

export const setOfflineMode = (active) => {
  if (active) {
    localStorage.setItem(STORAGE_KEYS.offlineMode, "true");
  } else {
    localStorage.removeItem(STORAGE_KEYS.offlineMode);
  }
};

const defaultSeed = () => {
  const adminId = generateId();
  const custId = generateId();
  const vehicleId = generateId();
  const now = new Date().toISOString();

  setCollection(STORAGE_KEYS.customers, [
    {
      _id: custId,
      fullName: "Benjamin Ngoma",
      nationalId: "123456789",
      phone: "0788000000",
      email: "ngomabenjamin301@gmail.com",
      address: "Kigali, Rwanda",
      createdAt: now,
      updatedAt: now,
    },
  ]);

  setCollection(STORAGE_KEYS.vehicles, [
    {
      _id: vehicleId,
      plateNumber: "RAB 301A",
      brand: "Toyota",
      model: "Land Cruiser",
      year: 1991,
      vehicleType: "SUV",
      purchasePrice: 30000,
      status: "available",
      createdAt: now,
      updatedAt: now,
    },
  ]);

  setCollection(STORAGE_KEYS.reservations, [
    {
      _id: generateId(),
      reservationDate: now,
      startDate: now,
      endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3).toISOString(),
      reservationStatus: "confirmed",
      rentalFee: 150,
      customer: custId,
      vehicle: vehicleId,
      recordedBy: adminId,
      createdAt: now,
      updatedAt: now,
    },
  ]);
};

export const ensureSeedData = () => {
  if (getCollection(STORAGE_KEYS.customers).length === 0) {
    defaultSeed();
  }
};

export const findById = (key, id) =>
  getCollection(key).find((item) => item._id === id);

export const populateReservation = (reservation) => {
  const customerId = reservation.customer?._id || reservation.customer;
  const vehicleId = reservation.vehicle?._id || reservation.vehicle;

  const customer = findById(STORAGE_KEYS.customers, customerId);
  const vehicle = findById(STORAGE_KEYS.vehicles, vehicleId);

  return {
    ...reservation,
    customer: customer || null,
    vehicle: vehicle || null,
  };
};

export const listReservationsPopulated = () =>
  getCollection(STORAGE_KEYS.reservations).map(populateReservation);

export const buildReportRows = () =>
  listReservationsPopulated().map((r) => ({
    customerFullName: r.customer?.fullName || "",
    customerNationalId: r.customer?.nationalId || "",
    customerPhone: r.customer?.phone || "",
    vehiclePlateNumber: r.vehicle?.plateNumber || "",
    vehicleBrand: r.vehicle?.brand || "",
    vehicleModel: r.vehicle?.model || "",
    vehicleYear: r.vehicle?.year || "",
    vehicleType: r.vehicle?.vehicleType || "",
    reservationDate: r.reservationDate,
    rentalStart: r.startDate,
    rentalEnd: r.endDate,
    reservationStatus: r.reservationStatus,
    rentalDate: r.rentalDate,
    returnDate: r.returnDate,
    rentalFee: r.rentalFee,
    rentalStatus: r.rentalStatus,
  }));
