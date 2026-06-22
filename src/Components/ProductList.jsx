import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../fetures/ShoppingCart/cartSlice";
import {
  fetchProducts,
  selectVisibleProducts,
  setSearchTerm,
  setSelectedCategory,
  setSortBy,
} from "../fetures/ShoppingCart/productSlice";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: low" },
  { value: "price-high", label: "Price: high" },
  { value: "rating", label: "Top rated" },
];

const formatCategory = (category) =>
  category
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

function ProductSkeleton() {
  return (
    <article className="product-card skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton-image" />
      <div className="skeleton-body">
        <div className="skeleton skeleton-line short" />
        <div className="skeleton skeleton-line wide" />
        <div className="skeleton skeleton-line" />
      </div>
      <div className="skeleton skeleton-footer" />
    </article>
  );
}

function ProductList() {
  const dispatch = useDispatch();
  const visibleProducts = useSelector(selectVisibleProducts);
  const { categories, status, error, searchTerm, selectedCategory, sortBy } =
    useSelector((state) => state.products);

  const isLoading = status === "loading" || status === "idle";
  const hasProducts = visibleProducts.length > 0;

  return (
    <section className="products-section" id="products">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Live catalog</p>
          <h2>Fresh picks from Fake Store API</h2>
        </div>
        <p className="section-copy">
          {hasProducts
            ? `${visibleProducts.length} products ready for your cart.`
            : "Explore apparel, jewelry, and tech essentials."}
        </p>
      </div>

      <div className="toolbar" aria-label="Product filters">
        <label className="search-field">
          <span>Search</span>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => dispatch(setSearchTerm(event.target.value))}
            placeholder="Find products"
          />
        </label>

        <div className="category-filter">
          <span>Categories</span>
          <div className="filter-row" role="group" aria-label="Categories">
            <button
              className={selectedCategory === "all" ? "chip active" : "chip"}
              type="button"
              onClick={() => dispatch(setSelectedCategory("all"))}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                className={
                  selectedCategory === category ? "chip active" : "chip"
                }
                key={category}
                type="button"
                onClick={() => dispatch(setSelectedCategory(category))}
              >
                {formatCategory(category)}
              </button>
            ))}
          </div>
        </div>

        <label className="sort-field">
          <span>Sort</span>
          <select
            value={sortBy}
            onChange={(event) => dispatch(setSortBy(event.target.value))}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error && (
        <div className="empty-state" role="alert">
          <h3>Products did not load</h3>
          <p>{error}</p>
          <button type="button" onClick={() => dispatch(fetchProducts())}>
            Try again
          </button>
        </div>
      )}

      {!error && (
        <div className="product-grid">
          {isLoading &&
            Array.from({ length: 8 }, (_, index) => (
              <ProductSkeleton key={index} />
            ))}

          {!isLoading &&
            visibleProducts.map((product, index) => (
              <article
                className="product-card"
                key={product.id}
                style={{ "--delay": `${index * 45}ms` }}
              >
                <div className="product-image-wrap">
                  <span className="product-badge">
                    {formatCategory(product.category)}
                  </span>
                  <img src={product.image} alt={product.title} />
                </div>
                <div className="product-info">
                  <div className="product-meta-row">
                    <span className="rating-pill">
                      {product.rating.rate.toFixed(1)} rating
                    </span>
                    <span>{product.rating.count} reviews</span>
                  </div>
                  <h3>{product.title}</h3>
                  <p className="product-description">{product.description}</p>
                </div>
                <div className="product-card-footer">
                  <div>
                    <span>Price</span>
                    <strong>${product.price.toFixed(2)}</strong>
                  </div>
                  <button
                    type="button"
                    onClick={() => dispatch(addToCart(product))}
                  >
                    Add to cart
                  </button>
                </div>
              </article>
            ))}
        </div>
      )}

      {!error && !isLoading && !hasProducts && (
        <div className="empty-state">
          <h3>No matching products</h3>
          <p>Try a different search or category.</p>
        </div>
      )}
    </section>
  );
}

export default ProductList;
