const mongoose = require ('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    coverImage: {
        type: String,
        default: ''
    },
    category: {
        type: String,
        enum: ['Fiction', 'Non-Fiction', 'Academic', 'Comics'],
        required: true
    },
    format: {
        type: String,
        enum: ['Hardcover', 'Paperback', 'E-Book'],
        required: true
    },
    availableCopies: {
        type: Number,
        required: true,
        default:5
    }
}, {timestamps:true});

module.exports = mongoose.model('Book', bookSchema);