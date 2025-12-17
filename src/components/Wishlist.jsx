export default function Wishlist({ wishlist, setWishlist, cart, setCart }) {
  const removeFromWishlist = id => {
    setWishlist(wishlist.filter(item => item.id !== id));
  };

  const moveToCart = item => {
    setCart([...cart, item]);
    removeFromWishlist(item.id);
  };

  return (
    <div className="products">
      {wishlist.length === 0 && <p>No items in wishlist</p>}

      {wishlist.map(item => (
        <div className="card" key={item.id}>
          <h3>{item.title}</h3>
          <p>₹{item.price}</p>

          <button
            className="btn primary"
            onClick={() => moveToCart(item)}
          >
            Move to Cart
          </button>

          <button
            className="btn danger"
            onClick={() => removeFromWishlist(item.id)}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
