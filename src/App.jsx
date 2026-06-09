import { useState, useCallback } from "react";
import Header from "./components/Header.jsx";
import ScheduleView from "./components/ScheduleView.jsx";
import GroupsView from "./components/GroupsView.jsx";
import StadiumsView from "./components/StadiumsView.jsx";
import MyListView from "./components/MyListView.jsx";

function App() {
  const [tab, setTab] = useState("schedule");
  const [bookmarks, setBookmarks] = useState(new Set());

  const toggleBookmark = useCallback((id) => {
    setBookmarks((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const clearBookmarks = useCallback(() => setBookmarks(new Set()), []);

  return (
    <div className="app">
      <Header tab={tab} setTab={setTab} bmCount={bookmarks.size} />

      <main className="main">
        {tab === "schedule" && (
          <ScheduleView bookmarks={bookmarks} onBookmark={toggleBookmark} />
        )}
        {tab === "groups" && <GroupsView />}
        {tab === "stadiums" && <StadiumsView />}
        {tab === "mylist" && (
          <MyListView
            bookmarks={bookmarks}
            onBookmark={toggleBookmark}
            onClearAll={clearBookmarks}
          />
        )}
      </main>
    </div>
  );
}

export default App;
