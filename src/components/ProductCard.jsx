export default function ProductCard({
  product,
  cart,
  setCart,
  wishlist,
  setWishlist
}) {
  const isInCart = cart.some(item => item.id === product.id);
  const isInWishlist = wishlist.some(item => item.id === product.id);

  const addToCart = () => setCart([...cart, product]);
  const removeFromCart = () =>
    setCart(cart.filter(item => item.id !== product.id));

  const toggleWishlist = () => {
    if (isInWishlist) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  return (
    <div className="card">
      <h3>{product.title}</h3>
      <p>Category: {product.category}</p>
      <p>₹{product.price}</p>
      <p>⭐ {product.rating}</p>

      {/* Cart Button */}
      {isInCart ? (
        <button className="btn danger" onClick={removeFromCart}>
          Remove from Cart
        </button>
      ) : (
        <button className="btn primary" onClick={addToCart}>
          Add to Cart
        </button>
      )}

      {/* Wishlist Button */}
      <button
        className={`btn wishlist ${isInWishlist ? "active" : ""}`}
        onClick={toggleWishlist}
      >
        {isInWishlist ? "❤️ Remove from Wishlist" : "🤍 Add to Wishlist"}
      </button>
    </div>
  );
}
