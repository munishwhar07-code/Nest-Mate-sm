import { useState, useEffect } from "react";
import "./App.css";

import Navbar          from "./components/Navbar";
import Hero            from "./components/Hero";
import StatsBar        from "./components/StatsBar";
import AddListingForm  from "./components/AddListingForm";
import ListingsSection from "./components/ListingSection";
import HowItWorks      from "./components/HowItWorks";
import Services        from "./components/Services";
import Footer          from "./components/Footer";
import BookingList from "./components/BookingList";

import { pgAPI } from "./api";

export default function App() {
  const [listings,  setListings]  = useState([]);
  const [query,     setQuery]     = useState("");
  const [showForm,  setShowForm]  = useState(false);
  const [pageReady, setPageReady] = useState(false);
  const [apiError,  setApiError]  = useState(false);

  // ── Fetch PGs from backend on mount ──────────────────────────
  useEffect(() => {
    const load = async () => {
      try {
        const res = await pgAPI.getAll();
        setListings(res.data || []);
        setApiError(false);
      } catch (err) {
        console.warn("Backend unavailable, using seed data:", err.message);
        setApiError(true);
        // Fallback to seed data if backend is offline
        setListings(FALLBACK_SEED);
      } finally {
        setTimeout(() => setPageReady(true), 300);
      }
    };
    load();
  }, []);

  // ── ADD listing (from form → backend already saved, we prepend) ──
  const handleAdd = (newListing) => {
    setListings(prev => [newListing, ...prev]);
    setShowForm(false);
  };

  // ── DELETE listing ────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm("Remove this listing from Nestmate?")) return;
    try {
      await pgAPI.delete(id);
    } catch (err) {
      console.warn("Delete failed:", err.message);
    }
    setListings(prev => prev.filter(l => (l._id || l.id) !== id));
  };

  // ── Room count update (after booking / vacating) ──────────────
  const handleRoomUpdate = (pgId, newAvailable) => {
    setListings(prev =>
      prev.map(l =>
        (l._id || l.id) === pgId
          ? { ...l, availableRooms: newAvailable }
          : l
      )
    );
  };

  if (!pageReady) {
    return (
      <div className="loading-screen">
        <div className="loading-logo"><span>Nest</span>mate<em>.</em></div>
        <p>Loading Tamil Nadu's student platform...</p>
      </div>
    );
  }

  return (
    <div className="app">
      {apiError && (
        <div className="api-banner">
          ⚠️ Running in offline mode — backend not connected. Start the backend server to enable bookings &amp; live data.
        </div>
      )}

      <Navbar onListClick={() => setShowForm(!showForm)} />
      <Hero query={query} setQuery={setQuery} />
      <StatsBar listings={listings} />

      {showForm && (
        <section className="form-section">
          <div className="container">
            <AddListingForm onAdd={handleAdd} />
          </div>
        </section>
      )}

      <ListingsSection
        listings={listings}
        onDelete={handleDelete}
        onRoomUpdate={handleRoomUpdate}
      />

      <HowItWorks />
      <Services />
      <BookingList />
      <Footer onListClick={() => setShowForm(true)} />
    </div>
  );
}

// ── Fallback seed data (shown when backend is offline) ─────────
const FALLBACK_SEED = [
  { id:1, type:"pg",   name:"Sri Lakshmi PG",     area:"Thiruparankundram", city:"madurai",    price:"₹4,500", tag:"Girls Only",   fresh:98,  rating:"4.7", availableRooms:5,  img:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&q=80" },
  { id:2, type:"pg",   name:"Ganesh Men's Hostel", area:"Kodimangalam",      city:"madurai",    price:"₹3,800", tag:"Boys Only",    fresh:85,  rating:"4.4", availableRooms:8,  img:"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&q=80" },
  { id:3, type:"pg",   name:"Royal Residency PG",  area:"RS Puram",          city:"coimbatore", price:"₹5,200", tag:"Both",         fresh:100, rating:"4.8", availableRooms:3,  img:"https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500&q=80" },
  { id:4, type:"mess", name:"Murugan Mess",         area:"Thiruparankundram", city:"madurai",    price:"₹2,200", tag:"✔ Qty Honest", fresh:95,  rating:"4.6", img:"https://images.unsplash.com/photo-1567521464027-f127ff144326?w=500&q=80" },
  { id:5, type:"mess", name:"Annapoorna Bhavan",    area:"Anna Nagar",        city:"madurai",    price:"₹1,900", tag:"⚠ Qty Drops",  fresh:72,  rating:"4.3", img:"https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=500&q=80" },
  { id:6, type:"mess", name:"Saravana Mess",        area:"RS Puram",          city:"coimbatore", price:"₹2,500", tag:"Non-Veg",      fresh:88,  rating:"4.5", img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80" },
];