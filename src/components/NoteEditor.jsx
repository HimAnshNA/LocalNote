import { useEffect, useState } from "react";

function NoteEditor({ draft, setDraft, onSave, onBack }) {
  const [status, setStatus] = useState("Draft Saved");

  useEffect(() => {
    if (!draft) return;

    setStatus("Saving...");

    const timer = setTimeout(() => {
      setStatus("Draft Saved");
    }, 500);

    return () => clearTimeout(timer);

    // note for myself : never forget to add stop timer condition if us sing sa setTimeout inside useEffect IMPOrtant
  }, [draft]);

 return (
  <div className="editor-container">
    <div className="editor-card">
      <h2>Add New Note</h2>

      <textarea
        className="editor-textarea"
        value={draft}
        placeholder="Start typing your notes..."
        onChange={(e) => setDraft(e.target.value)}
      />

      <div className="editor-actions">
        <button className="save-btn" onClick={onSave}>
          Save Note
        </button>

        <button className="back-btn" onClick={onBack}>
          Back to Notes
        </button>
      </div>

      <div className="status-text">
        {status === "Saving..." ? "Saving..." : "Draft Saved ✅"}
      </div>
    </div>
  </div>
);

}

export default NoteEditor;
// const styles = {
//   container: {
//     minHeight: "100vh",
//     background: "#0f1224",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     color: "white",
//   },
//   card: {
//     background: "#1c1f3a",
//     padding: "30px",
//     borderRadius: "15px",
//     width: "500px",
//   },
//   textarea: {
//     width: "100%",
//     height: "200px",
//     marginTop: "15px",
//     padding: "10px",
//     fontSize: "16px",
//   },
//   actions: {
//     marginTop: "15px",
//     display: "flex",
//     gap: "10px",
//   },
//   saveBtn: {
//     background: "#00d4ff",
//     border: "none",
//     padding: "10px",
//     cursor: "pointer",
//   },
//   backBtn: {
//     padding: "10px",
//     cursor: "pointer",
//   },
//   status: {
//     marginTop: "10px",
//     fontSize: "14px",
//     opacity: 0.8,
//   },
// };
