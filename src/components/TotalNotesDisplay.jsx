import React, { useMemo } from 'react';
import { useNotes } from '../context/NotesContext';

const TotalNotesDisplay = () => {
    const { notes } = useNotes();

    // useMemo to compute the total number of notes efficiently
    const totalNotes = useMemo(() => {
        console.log('Computing total notes count...');
        return notes.length;
    }, [notes]);

    return (
        <div className="stats">
            <span className="badge">Total Notes: {totalNotes}</span>
        </div>
    );
};

export default TotalNotesDisplay;
