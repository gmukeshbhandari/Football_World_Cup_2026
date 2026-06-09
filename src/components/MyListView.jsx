import { useState } from "react";
import { MATCHES } from "../data/matches.js";
import MatchCard from "./MatchCard.jsx";
import MatchModal from "./MatchModal.jsx";

export default function MyListView({ bookmarks, onBookmark, onClearAll }) {
  const [modal, setModal] = useState(null);

  const saved = MATCHES.filter((m) => bookmarks.has(m.id));

  if (saved.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">☆</div>
        <div className="empty-title">Your watchlist is empty</div>
        <div className="empty-sub">
          Tap the ☆ on any match card to save it here
        </div>
      </div>
    );
  }

  return (
    <div className="mylist-view">
      <div className="mylist-header">
        <span className="mylist-title">
          ★ {saved.length} Saved Match{saved.length > 1 ? "es" : ""}
        </span>
        <button className="clear-btn" onClick={onClearAll}>
          Clear All
        </button>
      </div>

      <div className="matches-grid">
        {saved.map((m) => (
          <MatchCard
            key={m.id}
            match={m}
            isBookmarked={bookmarks.has(m.id)}
            onBookmark={onBookmark}
            onClick={setModal}
          />
        ))}
      </div>

      {modal && (
        <MatchModal
          match={modal}
          isBookmarked={bookmarks.has(modal.id)}
          onBookmark={onBookmark}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
