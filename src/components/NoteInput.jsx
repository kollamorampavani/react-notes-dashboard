import React, { useState, useRef, useEffect } from 'react';
import { useNotes } from '../context/NotesContext';

const NoteInput = () => {
    const [inputValue, setInputValue] = useState('');
    const { addNote } = useNotes();

    // useRef to automatically focus the input field when the page loads
    const inputRef = useRef(null);

    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputValue.trim()) {
            addNote(inputValue);
            setInputValue('');
        }
    };

    return (
        <form className="input-group" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Type a new note..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                ref={inputRef}
            />
            <button type="submit">Add Note</button>
        </form>
    );
};

export default NoteInput;
