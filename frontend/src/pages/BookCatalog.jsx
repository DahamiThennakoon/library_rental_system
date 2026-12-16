import {useState, useEffect} from 'react';
import api, {API_URL} from '../api';

function BookCatalog({onSelectBook, onAddToCart, refreshTrigger}) {
    const [books,setBooks] = useState([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [format, setFormat] = useState('');
    const [availableOnly, setAvailableOnly] = useState(false);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchBooks= async () => {
        try{
            const params = {page,limit:10};
            if (search) params.search =search;
            if (category) params.category = category;
            if (format) params.format = format;
            if (availableOnly) params.available='true';

            const res =await api.get('/books', {params});
            setBooks(res.data.books);
            setTotalPages(res.data.totalPages || 1);
        } catch (err) {
            console.error('Error fetching books: ',err);
        }
    };

    useEffect(()=>{
        fetchBooks();
    }, [search, category, format, availableOnly, page, refreshTrigger]);

    return (
        <div>
            <h2>Library Book Catalog</h2>

            {/*search and combined filters*/}
            <div style={{display:'flex',gap:'10px',marginBottom:'15px', flexWrap:'wrap'}}>
                <input type="text" 
                placeholder="Search title, author, description..."
                value={search}
                onChange={(e)=> {setSearch(e.target.value); setPage(1);}}/>

                <select value={category} onChange={(e)=>{setCategory(e.target.value); setPage(1); }}>
                    <option value="">All Categories</option>
                    <option value="Fiction">Fiction</option>
                    <option value="Non-Fiction">Non-Fiction</option>
                    <option value="Academic">Academic</option>
                    <option value="Comics">Comics</option>
                </select>
                <select value={format} onChange={(e)=>{setFormat(e.target.value); setPage(1)}}>
                    <option value="">All Format</option>
                    <option value="Hardcover">Hardcover</option>
                    <option value="Paperback">Paperback</option>
                    <option value="E-Book">E-Book</option>
                </select>
                <label>
                    <input type="checkbox" checked={availableOnly} onChange={(e) => {setAvailableOnly(e.target.checked); setPage(1);}}
                    /> Available Only
                </label>
            </div>

            {/*Book List*/}
            <div>
                {books.map((book)=>(
                    <div key={book._id} style={{border: '1px solid #ddd', padding:'10px',marginBottom: '10px'}}>
                        {book.coverImage && (
                            <img src={`${API_URL}/books/image/${book.coverImage}`}
                                alt={Book.title}
                                style={{width: '80px', height:'100px',objectFit: 'cover',display:'block', marginBottom: '8px'}}
                            />
                        )}
                        <h3>{book.title} - <small>{book.author}</small></h3>
                        <p>Category: {book.category} | Format: {book.format} | Available Copies: {book.availableCopies}</p>
                        <button onClick={() =>onSelectBook(book)}>View Details</button>{' '}
                        <button disabled={book.availableCopies<=0} onClick={()=>onAddToCart(book, book.format)}>
                            {book.availableCopies>0? 'Add to Cart': 'Out of Stock'}
                        </button>
                    </div>
                ))}
            </div>

            {/*pagination*/}
            <div style={{marginTop:'15px'}}>
                <button disabled={page <=1} onClick={()=> setPage(page - 1)}>Prev</button>
                <span style={{margin:'0 10px'}}>Page {page} of {totalPages}</span>
                <button disabled={page >= totalPages} onClick={()=> setPage(page + 1)}>Next</button>
            </div>
        </div>
    );
}

export default BookCatalog;