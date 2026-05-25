import { useState } from "react";
import Card            from "./Card";
import RequirementModal from "./RequirementModal";

export default function ListingSection({ listings, onDelete, onRoomUpdate }) {
  const [tab,           setTab]           = useState("pg");
  const [query,         setQuery]         = useState("");
  const [showReqModal,  setShowReqModal]  = useState(false);

  const filtered = listings.filter(l =>
    l.type === tab &&
    (query === "" ||
      l.name.toLowerCase().includes(query.toLowerCase()) ||
      l.area.toLowerCase().includes(query.toLowerCase()) ||
      (l.city || "").toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <>
      <section id="listings" className="section listings-section">
        <div className="container">
          <span className="section-tag">Verified Listings</span>
          <h2 className="section-title">Find Your Stay &amp; Eat</h2>

          {/* Tab switcher + Post Requirement button */}
          <div className="tabs-row">
            <div className="tabs">
              <button
                className={tab === "pg" ? "tab active" : "tab"}
                onClick={() => setTab("pg")}
              >
                🏠 PG / Hostel
              </button>
              <button
                className={tab === "mess" ? "tab active" : "tab"}
                onClick={() => setTab("mess")}
              >
                🍱 Mess / Food
              </button>
            </div>

            {/* Post Requirement — only visible on PG tab */}
            {tab === "pg" && (
              <button
                className="btn btn-requirement"
                onClick={() => setShowReqModal(true)}
              >
                🔍 Post Requirement
              </button>
            )}
          </div>

          {/* Inline search */}
          <input
            className="listings-search"
            type="text"
            placeholder="Filter by name, area or city..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />

          <p className="results-count">
            Showing <strong>{filtered.length}</strong> listing{filtered.length !== 1 ? "s" : ""}
          </p>

          {/* Cards grid */}
          <div className="cards-grid">
            {filtered.length > 0
              ? filtered.map(item => (
                  <Card
                    key={item._id || item.id}
                    item={item}
                    onDelete={onDelete}
                    onRoomUpdate={onRoomUpdate}
                  />
                ))
              : (
                <p className="no-results">
                  No {tab === "pg" ? "PGs" : "messes"} found
                  {query ? ` for "${query}"` : ""}. Try adding one above.
                </p>
              )
            }
          </div>
        </div>
      </section>

      {showReqModal && (
        <RequirementModal onClose={() => setShowReqModal(false)} />
      )}
    </>
  );
}