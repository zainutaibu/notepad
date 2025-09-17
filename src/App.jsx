import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);

  // Load notes from localStorage on first render
  useEffect(() => {
    const storedNotes = localStorage.getItem("notes");
    if (storedNotes) {
      setNotes(JSON.parse(storedNotes));
    }
  }, []);

  // Sync notes to localStorage whenever notes state changes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add a new note
  const addNote = () => {
    const newNote = {
      id: uuidv4(),
      title: `Note ${notes.length + 1}`,
      content: "" // default empty content
    };
    setNotes([...notes, newNote]);
  };

  // Update note content in state
  const updateNote = (id, value) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, content: value } : note
      )
    );
  };

  // Save a single note
  const saveNote = (note) => {
    alert(`✅ ${note.title} saved!`);
  };

  // Delete note
  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div className="app">
      <h1 className="title">📝 NOTE</h1>
      <p className="subtitle">Write your thought & Save it</p>

      <button className="add-btn" onClick={addNote}>
        ➕ Add Note
      </button>

      <div className="notes-container">
        {notes.map((note, index) => (
          <div key={note.id} className="note-card">
            <h3>{note.title}</h3>
            <textarea
              value={note.content}
              onChange={(e) => updateNote(note.id, e.target.value)}
            />
            <div className="btn-group">
              <button onClick={() => deleteNote(note.id)}>🗑️</button>
              <button onClick={() => saveNote(note)}>💾</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
