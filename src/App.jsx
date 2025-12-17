import { useEffect, useState } from "react";
import productsData from "./data/products";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import "./App.css";

export default function App() {
  const [cart, setCart] = useState(
    () => JSON.parse(localStorage.getItem("cart")) || []
  );
  const [wishlist, setWishlist] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [category, setCategory] = useState("");
  const [rating, setRating] = useState("");
  const [page, setPage] = useState("products");

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const filteredProducts = productsData
    .filter(
      p =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
    )
    .filter(p => (category ? p.category === category : true))
    .filter(p => (rating ? p.rating >= rating : true))
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  return (
    <>
      <header className="header">
  <h2>Shopping Cart</h2>

  <div className="nav-actions">
    <button onClick={() => setPage("products")}>
      Products
    </button>

    <button onClick={() => setPage("wishlist")}>
      Wishlist 
    </button>

    <button className="cart-nav-btn">
       Cart
      {cart.length > 0 && (
        <span className="cart-badge">{cart.length}</span>
      )}
    </button>
  </div>
</header>


      <div className="container">
        <SearchBar setSearch={setSearch} />
        <Filters setSort={setSort} setCategory={setCategory} setRating={setRating} />

        {page === "products" && (
          <div className="products">
            {filteredProducts.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                cart={cart}
                setCart={setCart}
                wishlist={wishlist}
                setWishlist={setWishlist}
              />
            ))}
          </div>
        )}

        {page === "wishlist" && (
          <Wishlist
            wishlist={wishlist}
            setWishlist={setWishlist}
            cart={cart}
            setCart={setCart}
          />
        )}

        <Cart cart={cart} />
      </div>
    </>
  );
}
