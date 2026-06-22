import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Link, Route, Routes } from "react-router-dom";
import Cart from "./Components/Cart";
import Navbar from "./Components/Navbar";
import ProductList from "./Components/ProductList";
import { fetchProducts } from "./fetures/ShoppingCart/productSlice";

function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">Curated daily</p>
          <h1>Simple shopping, smooth cart flow.</h1>
          <p>
            Browse real products from Fake Store API, filter fast, and build a
            cart that feels polished from the first click.
          </p>
          <a href="#products" className="hero-button">
            Shop products
          </a>
        </div>

        <div className="hero-panel" aria-label="Featured store snapshot">
          <div className="hero-stat">
            <span>20</span>
            <p>API products</p>
          </div>
          <div className="hero-card mini-card one">
            <span>Tech</span>
            <strong>$109.95</strong>
          </div>
          <div className="hero-card mini-card two">
            <span>Jewelry</span>
            <strong>4.8 rating</strong>
          </div>
          <div className="hero-card big-card">
            <span>Cart page</span>
            <strong>Review quantities, totals, and checkout in one place.</strong>
          </div>
        </div>
      </section>

      <ProductList />
    </>
  );
}

function NotFoundPage() {
  return (
    <section className="empty-state route-empty">
      <h3>Page not found</h3>
      <p>The page you are looking for is not available.</p>
      <Link to="/">Back to shop</Link>
    </section>
  );
}

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="app-shell" id="top">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
