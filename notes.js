const fs = require("fs");

const loadNotes = () => {
  try {
    const dataStr = fs.readFileSync("notes.json", "utf-8");
    return JSON.parse(dataStr);
  } catch (error) {
    return [];
  }
};

const saveNotes = (notes) => {
  const dataJSON = JSON.stringify(notes);
  fs.writeFileSync("notes.json", dataJSON);
};

const addNote = (title, body) => {
  const notes = loadNotes();
  const duplicateNote = notes.find((note) => note.title === title);
  if (!duplicateNote) {
    notes.push({ title, body });
    saveNotes(notes);
    console.log("New note added");
  } else {
    console.log("Note title taken");
  }
};

const removeNote = (title) => {
  const notes = loadNotes();
  const notesToKeep = notes.filter((note) => {
    return note.title !== title;
  });
  if (notes.length > notesToKeep.length) {
    console.log("Note removed");
  } else {
    console.log("No note found");
  }
  saveNotes(notesToKeep);
};

const listNote = () => {
  const notes = loadNotes();
  if (notes.length === 0) {
    console.log("No notes found.");
    return;
  }
  console.log("Your notes:");
  console.log("------------");
  notes.forEach((note, index) => {
    console.log(`${index + 1}. ${note.title}`);
  });

  console.log("------------");
};

const readNote = (title) => {
  const notes = loadNotes();
  const note = notes.find((note) => note.title === title);
  if (note) {
    console.log(note.title);
    console.log(note.body);
  } else {
    console.log("note not found");
  }
};

module.exports = {
  addNote,
  removeNote,
  listNote,
  readNote,
};
