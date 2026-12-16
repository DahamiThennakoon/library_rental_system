function Cart({ cart, onChangeQty, onCheckout }) {
  const totalFee = cart.reduce((sum, item) => sum + item.quantity * 200, 0);

  return (
    <div>
      <h2>Your Rental Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cart.map((item, idx) => (
            <div key={idx} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
              <strong>{item.title}</strong> ({item.format}) — Qty: {item.quantity}{' '}
              <button onClick={() => onChangeQty(idx, 1)}>+</button>{' '}
              <button onClick={() => onChangeQty(idx, -1)}>-</button>
            </div>
          ))}
          <p><strong>Total Rental Fee (LKR 200/book):</strong> LKR {totalFee}</p>
          <button onClick={onCheckout}>Complete Checkout</button>
        </div>
      )}
    </div>
  );
}

export default Cart;