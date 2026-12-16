import { useState, useEffect } from 'react';
import api from './api';
import Navbar from './components/Navbar';
import BookCatalog from './pages/BookCatalog';
import BookDetail from './pages/BookDetail';
import AddBook from './pages/AddBook';
import Cart from './pages/Cart';
import Auth from './pages/Auth';

function App() {
  const [view, setView] = useState('catalog');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [selectedBook, setSelectedBook] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('guestCart')) || []);

  useEffect(() => {
    if (token) {
      api.get('/orders/cart', {
        headers: { Authorization: `Bearer ${token}` }
      }).then((res) => {
        if (res.data.length > 0) setCart(res.data);
      }).catch(console.error);
    }
  }, [token]);

  const updateCart = async (updatedCart) => {
    setCart(updatedCart);
    if (token) {
      await api.post('/orders/cart', { items: updatedCart }, {
        headers: { Authorization: `Bearer ${token}` }
      });
    } else {
      localStorage.setItem('guestCart', JSON.stringify(updatedCart));
    }
  };

  const handleAddToCart = (book, chosenFormat) => {
    const idx = cart.findIndex((i) => i.book === book._id && i.format === chosenFormat);
    const updated = [...cart];
    if (idx > -1) {
      updated[idx].quantity += 1;
    } else {
      updated.push({ book: book._id, title: book.title, format: chosenFormat, quantity: 1 });
    }
    updateCart(updated);
    alert(`Added "${book.title}" (${chosenFormat}) to cart!`);
  };

  const handleChangeQty = (index, delta) => {
    const updated = [...cart];
    updated[index].quantity += delta;
    if (updated[index].quantity <= 0) updated.splice(index, 1);
    updateCart(updated);
  };

  const handleLoginSuccess = async (newToken, newUser) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);

    if (cart.length > 0) {
      await api.post('/orders/cart', { items: cart }, {
        headers: { Authorization: `Bearer ${newToken}` }
      });
      localStorage.removeItem('guestCart');
    }
    setView('catalog');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken('');
    setUser(null);
    setCart([]);
    setView('catalog');
  };

  const handleCheckout = async () => {
    if (!token) {
      alert('Please log in to complete checkout.');
      setView('auth');
      return;
    }
    try {
      const res = await api.post('/orders/checkout', { items: cart }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert(`Checkout Successful! Order ID: ${res.data.order._id}. Confirmation email sent.`);
      setCart([]);
      setRefreshTrigger((prev) => prev + 1);
      setView('catalog');
    } catch (err) {
      alert(err.response?.data?.message || 'Checkout failed');
    }
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '900px', margin: 'auto' }}>
      <Navbar setView={setView} cartCount={totalCartItems} user={user} onLogout={handleLogout} />

      {view === 'catalog' && (
        <BookCatalog
          refreshTrigger={refreshTrigger}
          onSelectBook={(book) => { setSelectedBook(book); setView('detail'); }}
          onAddToCart={handleAddToCart}
        />
      )}

      {view === 'detail' && (
        <BookDetail
          book={selectedBook}
          onBack={() => setView('catalog')}
          onAddToCart={handleAddToCart}
        />
      )}

      {view === 'addBook' && (
        <AddBook onBookAdded={() => { setRefreshTrigger((prev) => prev + 1); setView('catalog'); }} />
      )}

      {view === 'cart' && (
        <Cart cart={cart} onChangeQty={handleChangeQty} onCheckout={handleCheckout} />
      )}

      {view === 'auth' && (
        <Auth onLoginSuccess={handleLoginSuccess} />
      )}
    </div>
  );
}

export default App;