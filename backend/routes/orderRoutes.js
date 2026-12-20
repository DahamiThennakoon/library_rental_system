const express = require('express');
const nodemailer = require('nodemailer');
const protect = require('../middleware/authMiddleware');
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const Book =  require('../models/Book');
const User = require('../models/User');

const router = express.Router();

const RENTAL_FEE_PER_BOOK = 200;

//get user cart
router.get('/cart', protect, async (req, res)=> {
    try {
        const cart = await Cart.findOne({user : req.userId});
        res.json(cart ? cart.items : []);
    } catch (error) {
        res.status(500).json({message: 'Error fetching cart', error:error.message});
    }
});

//save user cart
router.post('/cart', protect, async (req,res)=>{
    try{
        const {items} = req.body;
        let cart = await Cart.findOne({ user: req.userId});

        if (cart){
            cart.items=items;
            await cart.save();
        } else {
            cart = await Cart.create({user: req.userId, items });
        }
        res.json(cart.items);
    } catch (error) {
        res.status(500).json({message: 'Error saving cart', error: error.message});
    }
});

//checkout and confirmation mail
router.post('/checkout', protect, async (req,res)=>{
    try{
        const {items} = req.body;
        if (!items || items.length === 0){
            return res.status(400).json({message: 'Cart is empty'});
        }

        // total rental fee, update available copies
        let totalBooksCount = 0;
        for (const item of items) {
            totalBooksCount += item.quantity;
            const bookDoc = await Book.findById(item.book);
            if (bookDoc) {
                if (bookDoc.availableCopies < item.quantity){
                    return res.status(400).json({ message: `Not enough copies for ${bookDoc.title}` });
                }
                bookDoc.availableCopies -= item.quantity;
                await bookDoc.save();
            }
        }

        const totalRentalFee = totalBooksCount * RENTAL_FEE_PER_BOOK;
        const orderDate = new Date();
        const dueDate = new Date();
        dueDate.setDate(orderDate.getDate() + 14);

        //save order
        const newOrder = await Order.create({
            user:req.userId,
            books: items,
            totalRentalFee,
            orderDate,
            dueDate
        });

        //empty user cart
        await Cart.findOneAndUpdate({user: req.userId}, {items: []});

        //sending confirmation email
        const user = await User.findById(req.userId);
        if (user && process.env.EMAIL_USER && process.env.EMAIL_PASS){
          try {
            const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
            });

            const bookListText = items
            .map((b) => `- ${b.title} (${b.format}) x ${b.quantity}`)
            .join('\n');

            await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: `Library Rental Confirmation - Order #${newOrder._id}`,
            text: `Hello ${user.name},\n\nThank you for renting books from our library!\n\nOrder ID: ${newOrder._id}\nRental Date: ${orderDate.toDateString()}\nDue Date: ${dueDate.toDateString()}\nTotal Rental Fee: LKR ${totalRentalFee}\n\nRented Books:\n${bookListText}\n\nPlease return the books on or before the due date.`
            });
            console.log('Confirmation email sent successfully!');
        } catch (emailErr) {
            console.error('SMTP Email Warning (Network/Firewall):', emailErr.message);
        }
    }
    res.status(201).json({message: 'Checkout successful', order: newOrder});
    } catch (error) {
        res.status(500).json({message: 'Checkout failed', error: error.message});
    }
});

module.exports = router;