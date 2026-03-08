import React from 'react';
import './App.css';
import { NotesProvider } from './context/NotesContext';
import NoteInput from './components/NoteInput';
import NoteList from './components/NoteList';
import TotalNotesDisplay from './components/TotalNotesDisplay';

function App() {
  return (
    <NotesProvider>
      <div className="dashboard-container">
        <h1>Notes Dashboard</h1>

        <NoteInput />

        <NoteList />

        <TotalNotesDisplay />
      </div>
    </NotesProvider>
  );
}

export default App;
