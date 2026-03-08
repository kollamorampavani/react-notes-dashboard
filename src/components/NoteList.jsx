import React from 'react';
import { useNotes } from '../context/NotesContext';

const NoteList = () => {
    const { notes, selectedNoteId, setSelectedNoteId, deleteNote } = useNotes();

    if (notes.length === 0) {
        return <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)' }}>No notes yet. Add one above!</p>;
    }

    return (
        <div className="notes-list">
            {notes.map((note) => (
                <div
                    key={note.id}
                    className={`note-item ${selectedNoteId === note.id ? 'selected' : ''}`}
                    onClick={() => setSelectedNoteId(note.id)}
                >
                    <span className="note-content">{note.text}</span>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            deleteNote(note.id);
                        }}
                        style={{
                            background: 'rgba(239, 68, 68, 0.1)',
                            color: '#ef4444',
                            padding: '0.4rem 0.8rem',
                            fontSize: '0.8rem'
                        }}
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
};

export default NoteList;
