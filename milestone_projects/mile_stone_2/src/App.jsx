
import { useEffect, useMemo, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shopsphere-cart")) || [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState([]);

  // SAVE CART IN LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("shopsphere-cart", JSON.stringify(cart));
  }, [cart]);

  // FETCH PRODUCTS AND CATEGORIES
  useEffect(() => {
    async function loadStore() {
      try {
        setLoading(true);
        setError("");

        const [productResponse, categoryResponse] = await Promise.all([
          fetch("https://fakestoreapi.com/products"),
          fetch("https://fakestoreapi.com/products/categories"),
        ]);

        if (!productResponse.ok || !categoryResponse.ok) {
          throw new Error("Unable to load store data.");
        }

        const productData = await productResponse.json();
        const categoryData = await categoryResponse.json();

        setProducts(productData);
        setCategories(categoryData);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    loadStore();
  }, []);

  // SEARCH, FILTER AND SORT
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }

    if (search.trim()) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return result;
  }, [products, category, search, sort]);

  // ADD TO CART
  const addToCart = (product) => {
    setCart((previous) => {
      const existing = previous.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  };

  // INCREASE QUANTITY
  const increaseQuantity = (id) => {
    setCart((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // DECREASE QUANTITY
  const decreaseQuantity = (id) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // REMOVE PRODUCT
  const removeFromCart = (id) => {
    setCart((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  // CLEAR CART
  const clearCart = () => {
    setCart([]);
  };

  // WISHLIST
  const toggleWishlist = (id) => {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // CART COUNT
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // CART TOTAL
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="store">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">
          SHOP<span>SPHERE</span>.
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-actions">
          <a
            href="#cart"
            className="cart-icon"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <span>🛒</span>
            <span className="cart-count">{cartCount}</span>
          </a>

          <button className="profile-button">👤</button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-label">THE NEW WAY TO SHOP</span>

          <h1>
            Discover Your
            <br />
            <span>Perfect Style.</span>
          </h1>

          <p>
            Explore a world of carefully selected products.
            Quality, style and value come together in one place.
          </p>

          <a href="#products" className="shop-button">
            Explore Collection <span>→</span>
          </a>

          <div className="hero-stats">
            <div>
              <h3>Quality</h3>
              <small>Products</small>
            </div>
            <div>
              <h3>Easy</h3>
              <small>Shopping</small>
            </div>
            <div>
              <h3>Smart</h3>
              <small>Choices</small>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle"></div>

          <div className="hero-card">
            <span className="hero-card-tag">CURATED FOR YOU</span>
            <div className="hero-emoji">✦</div>
            <h2>Shop Better.</h2>
            <p>Live your style.</p>
          </div>

          <div className="floating-badge">✦ Premium Picks</div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="benefits">
        <div>
          <span>🚚</span>
          <div>
            <b>Free Delivery</b>
            <small>On selected orders</small>
          </div>
        </div>

        <div>
          <span>🔒</span>
          <div>
            <b>Secure Shopping</b>
            <small>Safe experience</small>
          </div>
        </div>

        <div>
          <span>⭐</span>
          <div>
            <b>Quality Products</b>
            <small>Carefully selected</small>
          </div>
        </div>

        <div>
          <span>💬</span>
          <div>
            <b>Customer Support</b>
            <small>Here to help</small>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="category-section" id="categories">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE OUR STORE</span>
            <h2>Shop by Category</h2>
          </div>

          <p>Find something that matches your needs.</p>
        </div>

        <div className="category-list">
          <button
            className={
              category === "all"
                ? "category-chip active"
                : "category-chip"
            }
            onClick={() => setCategory("all")}
          >
            ✨ All Products
          </button>

          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item
                  ? "category-chip active"
                  : "category-chip"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR COLLECTION</span>
            <h2>Explore Products</h2>
          </div>

          <span className="product-count">
            {filteredProducts.length} Products
          </span>
        </div>

        <div className="product-controls">
          <div className="search-box">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search your favourite products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {loading && (
          <div className="status-message">
            <div className="loader"></div>
            <h3>Discovering amazing products...</h3>
            <p>Please wait while our store loads.</p>
          </div>
        )}

        {error && (
          <div className="status-message error-message">
            <h3>Oops! Something went wrong.</h3>
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="status-message">
            <h3>No products found</h3>
            <p>Try another search or category.</p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("all");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.title}
                  />

                  <button
                    className={
                      wishlist.includes(product.id)
                        ? "wishlist-button liked"
                        : "wishlist-button"
                    }
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                  >
                    {wishlist.includes(product.id) ? "♥" : "♡"}
                  </button>

                  {product.rating.rate >= 4.5 && (
                    <span className="product-tag">
                      TOP RATED
                    </span>
                  )}
                </div>

                <div className="product-info">
                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3>{product.title}</h3>

                  <div className="rating">
                    ⭐ {product.rating.rate}
                    <span>
                      ({product.rating.count} reviews)
                    </span>
                  </div>

                  <div className="product-bottom">
                    <div className="price">
                      ${product.price.toFixed(2)}
                    </div>

                    <button
                      className="add-button"
                      onClick={() => addToCart(product)}
                    >
                      {cart.some((item) => item.id === product.id)
                        ? "✓ Added"
                        : "+ Add"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* SHOPPING CART */}
      <section
        className="cart-summary"
        id="cart"
        style={{
          flexDirection: "column",
          alignItems: "stretch",
          gap: "25px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px",
          }}
        >
          <div>
            <span className="eyebrow">YOUR SHOPPING BAG</span>
            <h2>Shopping Cart 🛒</h2>
            <p>{cartCount} items added to your bag</p>
          </div>

          {cart.length > 0 && (
            <button
              onClick={clearCart}
              style={{
                background: "#bd815c",
                color: "white",
                border: "none",
                padding: "12px 18px",
                borderRadius: "5px",
              }}
            >
              Clear Cart
            </button>
          )}
        </div>

        {/* EMPTY CART */}
        {cart.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "30px 10px",
              background: "#ffffff12",
              borderRadius: "8px",
            }}
          >
            <div style={{ fontSize: "45px" }}>🛍️</div>
            <h3>Your cart is empty!</h3>
            <p>Explore our collection and add your favourite products.</p>

            <a
              href="#products"
              className="shop-button"
              style={{ marginTop: "20px" }}
            >
              Continue Shopping →
            </a>
          </div>
        )}

        {/* CART PRODUCTS */}
        {cart.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
              padding: "18px",
              background: "#ffffff",
              color: "#26382e",
              borderRadius: "8px",
              flexWrap: "wrap",
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "85px",
                height: "85px",
                objectFit: "contain",
              }}
            />

            <div style={{ flex: 1, minWidth: "130px" }}>
              <h4 style={{ fontSize: "14px", marginBottom: "8px" }}>
                {item.title}
              </h4>

              <p style={{ color: "#bd815c", fontWeight: "bold" }}>
                ${item.price.toFixed(2)}
              </p>

              <p style={{ fontSize: "12px", color: "#777" }}>
                Subtotal: ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>

            {/* QUANTITY CONTROLS */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <button
                onClick={() => decreaseQuantity(item.id)}
                style={{
                  width: "32px",
                  height: "32px",
                  border: "1px solid #ddd",
                  borderRadius: "5px",
                  background: "#f5f2ec",
                }}
              >
                −
              </button>

              <strong>{item.quantity}</strong>

              <button
                onClick={() => increaseQuantity(item.id)}
                style={{
                  width: "32px",
                  height: "32px",
                  border: "1px solid #ddd",
                  borderRadius: "5px",
                  background: "#f5f2ec",
                }}
              >
                +
              </button>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              style={{
                border: "none",
                background: "transparent",
                color: "#d34c4c",
                fontWeight: "bold",
                padding: "8px",
              }}
            >
              Remove ✕
            </button>
          </div>
        ))}

        {/* GRAND TOTAL */}
        <div
          className="cart-total"
          style={{
            borderTop: "1px solid #ffffff30",
            paddingTop: "20px",
          }}
        >
          <span>Grand Total</span>
          <h2>${cartTotal.toFixed(2)}</h2>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="about">
        <a href="#home" className="logo">
          SHOP<span>SPHERE</span>.
        </a>

        <p>Discover more. Shop smarter. Live better.</p>

        <small>© 2026 ShopSphere. Built with React.</small>
      </footer>
    </div>
  );
}

export default App;
