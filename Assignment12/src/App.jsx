import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import { fetchProducts } from "./features/products/productSlice";
import {
  setSearch,
  setCategory,
  setSort,
} from "./features/products/productSlice";

import {
  selectFilteredProducts,
  selectCategories,
  selectProductById,
} from "./features/products/productSelectors";

import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  selectCartItems,
  selectCartCount,
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectFinalTotal,
} from "./features/cart/cartSlice";

import { login, logout } from "./features/auth/authSlice";
import { placeOrder } from "./features/orders/orderSlice";
import ProtectedRoute from "./components/ProtectedRoute";

function Header() {
  const count = useSelector(selectCartCount);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  return (
    <header className="header">
      <Link to="/" className="logo">ShopEase.</Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/orders">My Orders</Link>
        <Link to="/checkout">Cart ({count})</Link>

        {user ? (
          <>
            <span className="welcome-user">Hi, {user.name}</span>
            <button className="nav-button" onClick={() => dispatch(logout())}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
    </header>
  );
}

function Home() {
  const dispatch = useDispatch();

  const products = useSelector(selectFilteredProducts);
  const categories = useSelector(selectCategories);
  const preferences = useSelector((state) => state.products.preferences);
  const { loading, error, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  return (
    <main className="container">
      <section className="hero">
        <div>
          <p className="eyebrow">YOUR EVERYDAY SHOPPING DESTINATION</p>
          <h1>Find what you love.<br />Shop with ease.</h1>
          <p>Discover quality products at great prices.</p>
          <a href="#products" className="primary-button">Explore Products</a>
        </div>
        <div className="hero-icon">🛍️</div>
      </section>

      <section id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Explore Products</h2>
          </div>
          <span>{products.length} products</span>
        </div>

        <div className="filters">
          <input
            placeholder="Search products..."
            value={preferences.search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
          />

          <select
            value={preferences.category}
            onChange={(e) => dispatch(setCategory(e.target.value))}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "All"
                  ? "All Categories"
                  : category}
              </option>
            ))}
          </select>

          <select
            value={preferences.sort}
            onChange={(e) => dispatch(setSort(e.target.value))}
          >
            <option value="default">Default sorting</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {loading && <div className="message">Loading products...</div>}

        {error && (
          <div className="error">
            {error}
            <button onClick={() => dispatch(fetchProducts())}>Try Again</button>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="message">No products found. Try another search.</div>
        )}

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <Link to={`/product/${product.id}`} className="product-image">
                <img src={product.image} alt={product.title} />
              </Link>

              <p className="category">{product.category}</p>
              <Link to={`/product/${product.id}`} className="product-title">
                {product.title}
              </Link>

              <div className="product-bottom">
                <strong>${product.price.toFixed(2)}</strong>
                <span>★ {product.rating?.rate || "N/A"}</span>
              </div>

              <button
                className="primary-button full-button"
                onClick={() => dispatch(addToCart(product))}
              >
                Add to Cart
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function ProductDetails() {
  const { id } = useParams();
  const product = useSelector((state) =>
    selectProductById(state, Number(id))
  );
  const dispatch = useDispatch();

  if (!product) {
    return <main className="container message">Product not found. Return to the <Link to="/">home page</Link>.</main>;
  }

  return (
    <main className="container detail-layout">
      <img className="detail-image" src={product.image} alt={product.title} />
      <div>
        <p className="category">{product.category}</p>
        <h1>{product.title}</h1>
        <p className="rating">★ {product.rating?.rate} ({product.rating?.count} reviews)</p>
        <h2>${product.price.toFixed(2)}</h2>
        <p>{product.description}</p>
        <button
          className="primary-button"
          onClick={() => dispatch(addToCart(product))}
        >
          Add to Cart
        </button>
        <p><Link to="/">← Back to products</Link></p>
      </div>
    </main>
  );
}

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      alert("Please enter your name and email.");
      return;
    }

    dispatch(login({ name, email }));
    navigate("/checkout");
  }

  return (
    <main className="form-page">
      <form className="form-card" onSubmit={handleLogin}>
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Login to ShopEase</h1>
        <p className="muted">Demo login: enter any name and email.</p>

        <label>Your Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required />

        <label>Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button className="primary-button full-button">Login</button>
      </form>
    </main>
  );
}

function PriceSummary() {
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const tax = useSelector(selectTax);
  const total = useSelector(selectFinalTotal);

  return (
    <div className="summary">
      <h3>Price Details</h3>
      <p><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></p>
      <p><span>Discount</span><strong>−${discount.toFixed(2)}</strong></p>
      <p><span>Tax (5%)</span><strong>${tax.toFixed(2)}</strong></p>
      <hr />
      <p className="grand-total"><span>Final Total</span><strong>${total.toFixed(2)}</strong></p>
    </div>
  );
}

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const tax = useSelector(selectTax);
  const total = useSelector(selectFinalTotal);
  const user = useSelector((state) => state.auth.user);

  function handleCheckout() {
    if (items.length === 0) return;

    dispatch(placeOrder({
      user,
      items,
      subtotal,
      discount,
      tax,
      total,
    }));

    dispatch(clearCart());
    navigate("/orders");
  }

  if (items.length === 0) {
    return (
      <main className="container message">
        Your cart is empty. <Link to="/">Continue shopping</Link>
      </main>
    );
  }

  return (
    <main className="container">
      <h1 className="page-title">Your Shopping Cart</h1>

      <div className="checkout-layout">
        <section className="cart-list">
          {items.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div className="cart-info">
                <h3>{item.title}</h3>
                <p>${item.price.toFixed(2)} each</p>

                <div className="quantity">
                  <button onClick={() => dispatch(decreaseQuantity(item.id))}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                </div>
              </div>

              <button
                className="remove-button"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                Remove
              </button>
            </article>
          ))}
        </section>

        <aside>
          <PriceSummary />
          <button className="primary-button full-button" onClick={handleCheckout}>
            Place Order
          </button>
        </aside>
      </div>
    </main>
  );
}

function Orders() {
  const orders = useSelector((state) => state.orders.orders);
  const user = useSelector((state) => state.auth.user);

  return (
    <main className="container">
      <h1 className="page-title">Order History</h1>

      {orders.length === 0 && (
        <div className="message">You have no orders yet.</div>
      )}

      {orders.map((order) => (
        <article className="order-card" key={order.id}>
          <div>
            <h3>Order #{order.id}</h3>
            <p>{order.date}</p>
            <p>{order.items.length} different products</p>
            <p>Customer: {order.user?.name || user?.name || "Guest"}</p>
          </div>
          <div className="order-total">
            <strong>${order.total.toFixed(2)}</strong>
            <span className="success-label">Order Confirmed</span>
          </div>
        </article>
      ))}
    </main>
  );
}

function AppContent() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<main className="container message">Page not found.</main>} />
      </Routes>

      <footer>ShopEase © 2026 | Powered by Redux Toolkit</footer>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}