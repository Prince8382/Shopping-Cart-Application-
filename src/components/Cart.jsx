export default function Cart({ cart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart">
      <h3>Cart</h3>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map((item, index) => (
        <div className="cart-item" key={index}>
          <span>{item.title}</span>
          <span>₹{item.price}</span>
        </div>
      ))}

      <div className="total">Total: ₹{total}</div>
      <div className="checkout-btn">Checkout ₹{total}</div>
    </div>
  );
}
