function Navbar({ setView, cartCount, user, onLogout}) {
    return (
        <nav style = {{display: 'flex', gap:'12px', borderBottom: '1px solid #ccc', paddingBottom:'10px', marginBottom:'20px', flexWrap:'wrap'}}>
            <button onClick={() => setView('catalog')}>Book Catalog</button>
            <button onClick={() => setView('addBook')}>Add Book</button>
            <button onClick={() => setView('cart')}>Rental Cart</button>
            {user ? (
                <>
                  <span>Welcome, {user.name}</span>
                  <button onClick={onLogout}>Logout</button>
                </>
            ) : (
                <button onClick={() => setView('auth')}>Login/Register</button>
            )};
        </nav>
    );
}

export default Navbar;