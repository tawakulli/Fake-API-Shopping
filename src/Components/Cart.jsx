import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  selectCartCount,
  selectCartSubtotal,
} from "../fetures/ShoppingCart/cartSlice";

function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const itemCount = useSelector(selectCartCount);
  const subtotal = useSelector(selectCartSubtotal);
  const shipping = subtotal > 100 || subtotal === 0 ? 0 : 8.99;
  const discount = subtotal > 200 ? subtotal * 0.08 : 0;
  const total = subtotal + shipping - discount;

  if (items.length === 0) {
    return (
      <section className="cart-page">
        <div className="cart-empty-page">
          <span className="empty-cart-mark">0</span>
          <p className="eyebrow">Your cart</p>
          <h1>Your cart is empty</h1>
          <p>
            Add your favorite products from the shop and come back here to
            review everything before checkout.
          </p>
          <Link className="hero-button" to="/">
            Continue shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="cart-page-heading">
        <div>
          <p className="eyebrow">Checkout preview</p>
          <h1>Your shopping cart</h1>
          <p>{itemCount} items are ready for review.</p>
        </div>
        <Link className="continue-link" to="/">
          Continue shopping
        </Link>
      </div>

      <div className="cart-layout">
        <div className="cart-list-panel">
          <div className="cart-list-header">
            <span>Product</span>
            <span>Total</span>
          </div>

          <div className="cart-page-items">
            {items.map((item) => (
              <article className="cart-page-item" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="cart-page-item-info">
                  <p>{item.category}</p>
                  <h2>{item.title}</h2>
                  <button
                    className="remove-button"
                    type="button"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    Remove
                  </button>
                </div>

                <div className="cart-page-controls">
                  <div className="quantity-control">
                    <button
                      type="button"
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                      aria-label={`Decrease ${item.title}`}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => dispatch(increaseQuantity(item.id))}
                      aria-label={`Increase ${item.title}`}
                    >
                      +
                    </button>
                  </div>
                  <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                  <span>${item.price.toFixed(2)} each</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="order-panel" aria-label="Order summary">
          <div className="order-panel-header">
            <p className="eyebrow">Summary</p>
            <h2>Order details</h2>
          </div>

          <div className="summary-lines">
            <div>
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <div>
              <span>Shipping</span>
              <strong>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</strong>
            </div>
            <div>
              <span>Discount</span>
              <strong>{discount > 0 ? `-$${discount.toFixed(2)}` : "$0.00"}</strong>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <strong>${total.toFixed(2)}</strong>
            </div>
          </div>

          <div className="cart-note">
            <span>Free shipping over $100</span>
            <span>8% discount over $200</span>
          </div>

          <button className="checkout-button" type="button">
            Checkout now
          </button>
          <button
            className="clear-button"
            type="button"
            onClick={() => dispatch(clearCart())}
          >
            Clear cart
          </button>
        </aside>
      </div>
    </section>
  );
}

export default Cart;
