const express = require('express');
const mongoos = require('mongoose');
const cors = require('cors');
const { default: mongoose } = require('mongoose');
require ('dotenv').config();

const app=express();

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth',authRoutes);

const bookRoutes = require ('./routes/bookRoutes');
app.use('/api/books', bookRoutes);

const orderRoutes = require('./routes/orderRoutes');
app.use('/api/orders', orderRoutes);

//test route
app.get('/',(req,res)=>{
    res.send('Lirary rental APT is running...')
});

//MongoDB connection & server start
const PORT=process.env.PORT||5000;

mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log('MongoDB connected successfully.');
        app.listen(PORT,()=>console.log(`Server running on port ${PORT}`));
    })
    .catch((err)=>{
        console.error('MongoDB connection error: ',err.message);
    })