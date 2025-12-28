import { useEffect, useState } from "react";
import NotesList from "./components/NotesList";
import NoteEditor from "./components/NoteEditor";

function App() {
  const [view, setView] = useState("list");

  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [draft, setDraft] = useState(() => {
    return localStorage.getItem("draft") || "";
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("draft", draft);
  }, [draft]);

  return (
    <>
    <div className="appBox">
      {view === "list" && (
        <NotesList
          notes={notes}
          onAdd={() => setView("editor")}
          onDelete={(id) =>
            setNotes(notes.filter((note) => note.id !== id))
             }
                 />
      )}

      {view === "editor" && (
        <NoteEditor
          draft={draft}
          setDraft={setDraft}
          onSave={() => {
               if (!draft.trim()) return;

             setNotes([
              ...notes,
                 {
                id: Date.now(),
                content: draft,
                createdAt: new Date().toLocaleString("en-US", {
  month: "long",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
}),
              },
            ]);

            setDraft("");
            setView("list");
          }}
          onBack={() => setView("list")}
        />
      )}

      </div>
    </>
  );
}

export default App;
