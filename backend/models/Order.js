const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    books: [
        {
            book: {type:mongoose.Schema.Types.ObjectId, ref: 'Book'},
            title: String,
            format:String,
            quantity: Number
        }
    ],
    totalRentalFee: {
        type: Number,
        required: true
    },
    orderDate: {
        type: Date,
        default: Date.now
    },
    dueDate: {
        type: Date,
        required: true
    }
}, {timestamps: true});

module.exports = mongoose.model('Order', orderSchema);