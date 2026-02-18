const express = require('express');
const notesModel = require('./models/notes.models');

const app = express();
app.use(express.json());

// POST => Create a new note
app.post("/notes", async (req, res) => {
    try {
        const { title, description } = req.body;
        const newNote = await notesModel.create({
            title: title,
            description: description,
        });
        return res.status(201).json({
            message: 'Note created successfully',
            note: newNote,
        });
    } catch (error) {
        console.error('Error creating note:', error);
        return res.status(500).json({ error: 'Failed to create note' });
    }
});

// GET => Retrieve all notes
app.get("/notes", async (req, res) => {
    try {
        const notes = await notesModel.find();
        return res.status(200).json({
            message: 'Notes retrieved successfully',
            notes: notes,
        });
    } catch (error) {
        console.error('Error retrieving notes:', error);
        return res.status(500).json({ error: 'Failed to retrieve notes' });
    }
});

// DELETE => Delete a note by ID
app.delete("/notes/:id", async (req, res) => {
    try {
        const noteId = req.params.id;
        const deletedNote = await notesModel.findByIdAndDelete(noteId);
        return res.status(200).json({
            message: 'Note deleted successfully',
            note: deletedNote,
        });
    } catch (error) {
        console.error('Error deleting note:', error);
        return res.status(500).json({ error: 'Failed to delete note' });
    }
});

// PATCH => Update a note by ID
app.patch("/notes/:id", async (req, res) => {
    try {
        const noteID = req.params.id;
        const { title, description } = req.body;
        const updatedNote = await notesModel.findByIdAndUpdate(noteID, { title, description }, { new: true });
        return res.status(200).json({
            message: 'Note updated successfully',
            note: updatedNote,
        });
    } catch (error) {
        console.error('Error updating note:', error);
        return res.status(500).json({ error: 'Failed to update note' });
    }
});

module.exports = app;