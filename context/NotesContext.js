import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const loadNotes = async () => {
      const stored = await AsyncStorage.getItem("notes");
      if (stored) setNotes(JSON.parse(stored));
    };
    loadNotes();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (title, content) => {
    setNotes([...notes, { id: Date.now().toString(), title, content }]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const updateNote = (id, newTitle, newContent) => {
    setNotes(
      notes.map((n) =>
        n.id === id ? { ...n, title: newTitle, content: newContent } : n
      )
    );
  };

  return (
    <NotesContext.Provider value={{ notes, addNote, deleteNote, updateNote }}>
      {children}
    </NotesContext.Provider>
  );
};
