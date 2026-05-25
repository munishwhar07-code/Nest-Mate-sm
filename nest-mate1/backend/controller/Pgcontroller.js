const PG = require("../models/PG");

// ── GET all PGs ───────────────────────────────────────────────
exports.getAllPGs = async (req, res) => {
  try {
    const { city, type, tag } = req.query;
    const filter = { isActive: true };
    if (city)  filter.city  = city.toLowerCase();
    if (type)  filter.type  = type;
    if (tag)   filter.tag   = tag;

    const pgs = await PG.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: pgs.length, data: pgs });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ── GET single PG ─────────────────────────────────────────────
exports.getPGById = async (req, res) => {
  try {
    const pg = await PG.findById(req.params.id);
    if (!pg) return res.status(404).json({ success: false, error: "PG not found" });
    res.json({ success: true, data: pg });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ── POST create PG listing ────────────────────────────────────
exports.createPG = async (req, res) => {
  try {
    const {
      name, area, city, price, type, tag, phone, img,
      totalRooms, availableRooms, amenities, ownerName, ownerEmail,
    } = req.body;

    const rooms = parseInt(availableRooms || totalRooms || 0);

    const pg = await PG.create({
      name, area, city, price: Number(price), type, tag, phone, img,
      totalRooms: parseInt(totalRooms || rooms),
      availableRooms: rooms,
      amenities: amenities || {},
      ownerName: ownerName || "",
      ownerEmail: ownerEmail || "",
    });

    res.status(201).json({ success: true, data: pg });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// ── PUT update PG ─────────────────────────────────────────────
exports.updatePG = async (req, res) => {
  try {
    const pg = await PG.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!pg) return res.status(404).json({ success: false, error: "PG not found" });
    res.json({ success: true, data: pg });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// ── DELETE PG ─────────────────────────────────────────────────
exports.deletePG = async (req, res) => {
  try {
    const pg = await PG.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    if (!pg) return res.status(404).json({ success: false, error: "PG not found" });
    res.json({ success: true, message: "PG listing removed" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ── Seed initial data (dev use) ───────────────────────────────
exports.seedPGs = async (req, res) => {
  try {
    await PG.deleteMany({});
    const seed = [
      {
        name: "Sri Lakshmi PG", area: "Thiruparankundram", city: "madurai",
        price: 4500, type: "pg", tag: "Girls Only", phone: "9876543210",
        img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&q=80",
        fresh: 98, rating: "4.7", totalRooms: 20, availableRooms: 5,
        amenities: { wifi: true, food: true, security: true },
        ownerName: "Lakshmi Devi",
      },
      {
        name: "Ganesh Men's Hostel", area: "Kodimangalam", city: "madurai",
        price: 3800, type: "pg", tag: "Boys Only", phone: "9876543211",
        img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&q=80",
        fresh: 85, rating: "4.4", totalRooms: 30, availableRooms: 8,
        amenities: { wifi: true, laundry: true },
        ownerName: "Ganesh Kumar",
      },
      {
        name: "Royal Residency PG", area: "RS Puram", city: "coimbatore",
        price: 5200, type: "pg", tag: "Both", phone: "9876543212",
        img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500&q=80",
        fresh: 100, rating: "4.8", totalRooms: 25, availableRooms: 3,
        amenities: { wifi: true, ac: true, food: true, security: true, parking: true },
        ownerName: "Raja Gopal",
      },
      {
        name: "Murugan Mess", area: "Thiruparankundram", city: "madurai",
        price: 2200, type: "mess", tag: "✔ Qty Honest", phone: "9876543213",
        img: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=500&q=80",
        fresh: 95, rating: "4.6", totalRooms: 0, availableRooms: 0,
      },
      {
        name: "Annapoorna Bhavan", area: "Anna Nagar", city: "madurai",
        price: 1900, type: "mess", tag: "⚠ Qty Drops", phone: "9876543214",
        img: "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=500&q=80",
        fresh: 72, rating: "4.3", totalRooms: 0, availableRooms: 0,
      },
      {
        name: "Saravana Mess", area: "RS Puram", city: "coimbatore",
        price: 2500, type: "mess", tag: "Non-Veg", phone: "9876543215",
        img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80",
        fresh: 88, rating: "4.5", totalRooms: 0, availableRooms: 0,
      },
    ];
    const created = await PG.insertMany(seed);
    res.json({ success: true, message: `Seeded ${created.length} listings`, data: created });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};