function NotesList({ notes, onAdd, onDelete }) {
  return (
    <div className="notes-container">
      <h1 className="notes-title">Your Notes</h1>

      <button className="add-btn" onClick={onAdd}>
        + Add Note
      </button>

      {notes.length === 0 && (
        <p className="empty-text">No notes yet...</p>
      )}

      <div className="notes-list">
        {notes.map((note) => (
          <div key={note.id} className="note-card">
            <p className="note">{note.content}</p>
            <p className="small">Created at: {note.createdAt}</p>

            <button
              className="delete-btn"
              onClick={() => {
                const ok = window.confirm(
                  "Do you want to delete this note?"
                );
                if (ok) onDelete(note.id);
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NotesList;
