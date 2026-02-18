const  { mongoose, Schema } = require('mongoose');

const notesSchema = new Schema({
    title: String, 
    description: String,
});

const notesModel = mongoose.model('notes', notesSchema);

module.exports = notesModel;
