const mongoose = require ('mongoose');
require ('dotenv').config();
const Book = require('./models/Book');

const demoBooks=[
    { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', description: 'A classic novel set in the Jazz Age.', category: 'Fiction', format: 'Paperback', availableCopies: 4 },
  { title: '1984', author: 'George Orwell', description: 'Dystopian social science fiction novel.', category: 'Fiction', format: 'Hardcover', availableCopies: 6 },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', description: 'A novel about racial injustice in the Deep South.', category: 'Fiction', format: 'Paperback', availableCopies: 3 },
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', description: 'Fantasy adventure of Bilbo Baggins.', category: 'Fiction', format: 'E-Book', availableCopies: 10 },
  { title: 'Pride and Prejudice', author: 'Jane Austen', description: 'Romantic novel of manners.', category: 'Fiction', format: 'Paperback', availableCopies: 0 },
  { title: 'Sapiens: A Brief History of Humankind', author: 'Yuval Noah Harari', description: 'History of the human species from the Stone Age.', category: 'Non-Fiction', format: 'Hardcover', availableCopies: 5 },
  { title: 'Atomic Habits', author: 'James Clear', description: 'Practical guide to building good habits.', category: 'Non-Fiction', format: 'Paperback', availableCopies: 8 },
  { title: 'Educated', author: 'Tara Westover', description: 'A memoir about overcoming lack of formal education.', category: 'Non-Fiction', format: 'E-Book', availableCopies: 7 },
  { title: 'Becoming', author: 'Michelle Obama', description: 'Memoir by the former First Lady of the United States.', category: 'Non-Fiction', format: 'Hardcover', availableCopies: 2 },
  { title: 'The Psychology of Money', author: 'Morgan Housel', description: 'Timeless lessons on wealth and greed.', category: 'Non-Fiction', format: 'Paperback', availableCopies: 6 },
  { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', description: 'Comprehensive textbook on computer algorithms.', category: 'Academic', format: 'Hardcover', availableCopies: 3 },
  { title: 'Clean Code', author: 'Robert C. Martin', description: 'A handbook of agile software craftsmanship.', category: 'Academic', format: 'Paperback', availableCopies: 4 },
  { title: 'Operating System Concepts', author: 'Abraham Silberschatz', description: 'Core concepts of modern operating systems.', category: 'Academic', format: 'E-Book', availableCopies: 9 },
  { title: 'Database System Concepts', author: 'Henry F. Korth', description: 'Foundational textbook on relational and NoSQL databases.', category: 'Academic', format: 'Hardcover', availableCopies: 2 },
  { title: 'Computer Networking: A Top-Down Approach', author: 'James Kurose', description: 'Modern guide to computer networks and protocols.', category: 'Academic', format: 'Paperback', availableCopies: 0 },
  { title: 'Batman: Year One', author: 'Frank Miller', description: 'Origin story of Batman in Gotham City.', category: 'Comics', format: 'Paperback', availableCopies: 5 },
  { title: 'Spider-Man: Blue', author: 'Jeph Loeb', description: 'Classic Spider-Man graphic novel.', category: 'Comics', format: 'Hardcover', availableCopies: 3 },
  { title: 'Watchmen', author: 'Alan Moore', description: 'Critically acclaimed superhero graphic novel.', category: 'Comics', format: 'Paperback', availableCopies: 4 },
  { title: 'Maus', author: 'Art Spiegelman', description: 'Pulitzer Prize-winning historical graphic novel.', category: 'Comics', format: 'E-Book', availableCopies: 6 },
  { title: 'Persepolis', author: 'Marjane Satrapi', description: 'Autobiographical graphic novel set in Iran.', category: 'Comics', format: 'Paperback', availableCopies: 5 }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        await Book.deleteMany();
        await Book.insertMany(demoBooks);
        console.log('20 Demo Books seeded successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding books: ', error.message);
        process.exit(1);
    }
};

seedDatabase();