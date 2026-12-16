const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const {Readable} = require('stream');
const Book = require('../models/Book');
const { title } = require('process');

const router = express.Router();

//Multer memory storage
const upload = multer({storage: multer.memoryStorage()});

//GET all books with search,filters, pagination
router.get('/', async(req, res)=>{
    try {
        const { search, category, format, available, page =1, limit =10} = req.query;

        let query = {};

        if (search) {
            query.$or=[
                {title: {$regex: search, $options: 'i'}},
                {author: {$regex: search, $options: 'i'}},
                {description: {$regex: search, $options: 'i'}}
            ];
        }

        if (category) query.category = category;
        if (format) query.format = format;
        if (available === 'true') query.availableCopies = {$gt: 0};

        const skip = (Number(page) -1)* Number(limit);

        const books = await Book.find(query).skip(skip).limit(Number(limit));
        const totalBooks = await Book.countDocuments(query);

        res.json({
            books,
            currentPage: Number(page),
            totalPages: Math.ceil(totalBooks / Number(limit)),
            totalBooks
        });
    } catch (error) {
        res.status(500).json({message: 'Error fetching books', error:error.message});
    }
});

//Get single book details
router.get('/:id', async (req, res) => {
    try {
        const book=await Book.findById(req.params.id);
        if (!book) return res.status(404).json({message: 'Book not found'});
        res.json(book);
    } catch (error) {
        res.status(500).json({message: 'Error fetching book details', error: error.message});
    }
});

//add new book with GRIDFS image upload
router.post('/',upload.single('coverImage'),async (req,res) => {
    try {
        const {title, author, description, category, format, availableCopies} = req.body;
        let coverImageId = '';

        if (req.file) {
            const bucket = new mongoose.mongo.GridFSBucket(mongoose.Connection.db, {
                bucketName: 'uploads'
            });

            const readableStream = Readable.from(req.file.buffer);
            const uploadStream = bucket.openUploadStream(req.file.originalName, {
                contentType: req.file.mimetype
            });

            await new Promise((resolve, reject)=> {
                readableStream.pipe(uploadStream)
                .on('error',reject)
                .on('finish', ()=>{
                    coverImageId = uploadStream.id.toString();
                    resolve();
                });
            });
        }

        const newBook = new Book({
            title,
            author,
            description,
            coverImage: coverImageId,
            category,
            formary,
            availableCopies: Number(availableCopies) || 5
        });

        await newBook.save();
        res.status(201).json(newBook);
    } catch (error) {
        res.status(500).json({message: 'Error creating book', error:error.message});
    }
});

//serve cover image from GRIDFS 
router.get('/image/:id', async (req, res)=>{
    try{
        const bucket = new mongoose.mongo.GridFSBucket(mongoose.connection.db,{
            bucketName: 'uploads'
        });

        const fileID = new mongoose.Types.ObjectId(req.params.id);
        const downloadStream = bucket.openDownloadStream(fileId);

        downloadStream.on('error',() => {
            res.status(404).json({message: 'Image not found'});
        });

        downloadStream.pipe(res);
    } catch (error){
        res.status(400).json({message: 'Invalid image ID'});
    }
});

module.exports = router;