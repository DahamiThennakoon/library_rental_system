import { API_URL } from "../api";

function BookDetail({book, onBack, onAddToCart}) {
    if (!book) return null;

    return (
        <div>
            <button onClick={onClick}> Back to Catalog</button>
            <h2>{book.title}</h2>
            {book.coverImage && (
                <img src={`${API_URL}/books/image/${book.coverImage}`} alt={book.title}
                     style={{width: '120px', height: '160px', objectFit: 'cover'}}
                />
            )}
            <p><strong>Author:</strong> {book.author}</p>
            <p><strong>Description:</strong> {book.description}</p>
            <p><strong>Category:</strong> {book.category}</p>
            <p><strong>Format:</strong> {book.format}</p>
            <p><strong>Available Copies:</strong> {book.availableCopies}</p>
            <button disabled={book.availableCopies <=0} onClick={()=> onAddToCart(book, book.format)}>
                Add to Rental Cart
            </button>
        </div>
    );
}

export default BookDetail;