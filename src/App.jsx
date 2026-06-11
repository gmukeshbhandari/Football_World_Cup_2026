import { useCallback, useMemo } from "react";
import Header from "./components/Header.jsx";
import ScheduleView from "./components/ScheduleView.jsx";
import GroupsView from "./components/GroupsView.jsx";
import StadiumsView from "./components/StadiumsView.jsx";
import MyListView from "./components/MyListView.jsx";
import { useLocalStorage } from "./hooks/useLocalStorage.js";

export default function App() {
  // Tab — persisted so the user returns to the same tab after refresh
  const [tab, setTab] = useLocalStorage("wc2026_tab", "schedule");

  // Bookmarks — stored as an array in localStorage (Sets aren't JSON-serializable)
  // Converted to a Set for O(1) lookups everywhere in the UI
  const [bookmarkIds, setBookmarkIds] = useLocalStorage("wc2026_bookmarks", []);
  const bookmarks = useMemo(() => new Set(bookmarkIds), [bookmarkIds]);

  const toggleBookmark = useCallback(
    (id) => {
      setBookmarkIds((prev) => {
        const set = new Set(prev);
        set.has(id) ? set.delete(id) : set.add(id);
        return Array.from(set);
      });
    },
    [setBookmarkIds],
  );

  const clearBookmarks = useCallback(() => {
    setBookmarkIds([]);
  }, [setBookmarkIds]);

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
