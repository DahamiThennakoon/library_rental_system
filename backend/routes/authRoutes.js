const express = require ('express');
const bcrypt = require ('bcryptjs');
const jwt = require ('jsonwebtoken');
const User = require ('../models/User');

const router = express.Router();

//Register route
router.post('/register',async(req, res)=>{
    try {
        const {name, email, password} = req.body;

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });
        await newUser.save();

        res.status(201).json({message: 'User registered successfully'});
    } catch (error) {
        res.status(500).json({message: 'Server error', error: error.message});
    }
});

//Login route
router.post('/login', async(req,res)=>{
    try{
        const {email, password }= req.body;

        //check the user using email
        const user=await User.findOne({email});
        if (!user){
            return res.status(400).json({message:'Invalid email or password'});
        }

        const isMatch = await bcrypt.compare(password,user.password);
        if (!isMatch){
            return res.status(400).json({message:'Invalid email or password'});
        } 

        const token=jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '1d'});

        res.json({
            token, user: {id: user._id, name:user.name, email: user.email}
        });
    } catch (error) {
        res.status(500).json({message: 'Server error', error:error.message});
    }
});

module.exports=router;