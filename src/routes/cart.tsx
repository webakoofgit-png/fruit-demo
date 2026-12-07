import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useState } from "react";
import { formatPrice } from "@/data/store";
import { useStore } from "@/store/StoreContext";

export const Route = createFileRoute("/cart")({ component: CartPage });
function CartPage() {
  const { cart, subtotal, setQuantity, removeFromCart } = useStore();
  const [checkout, setCheckout] = useState(false);
  return (
    <section className="cart-page container-wide">
      <div className="simple-page-title">
        <span className="eyebrow">Your fresh picks</span>
        <h1>Shopping basket</h1>
        <p>
          {cart.length
            ? `${cart.length} product${cart.length > 1 ? "s" : ""} waiting for you.`
            : "There’s plenty of fresh to discover."}
        </p>
      </div>
      {cart.length ? (
        <div className="cart-layout">
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-page-line" key={`${item.product.id}-${item.variant}`}>
                <img src={item.product.image} alt={item.product.name} />
                <div className="cart-line-copy">
                  <Link to="/product/$slug" params={{ slug: item.product.slug }}>
                    {item.product.name}
                  </Link>
                  <span>{item.product.variants[item.variant].label}</span>
                  <div className="quantity">
                    <button
                      onClick={() => setQuantity(item.product.id, item.quantity - 1, item.variant)}
                    >
                      <Minus />
                    </button>
                    <b>{item.quantity}</b>
                    <button
                      onClick={() => setQuantity(item.product.id, item.quantity + 1, item.variant)}
                    >
                      <Plus />
                    </button>
                  </div>
                </div>
                <strong>
                  {formatPrice(
                    item.product.price *
                      item.product.variants[item.variant].multiplier *
                      item.quantity,
                  )}
                </strong>
                <button
                  className="trash"
                  onClick={() => removeFromCart(item.product.id, item.variant)}
                >
                  <Trash2 />
                </button>
              </div>
            ))}
          </div>
          <aside className="cart-summary">
            <h2>Basket summary</h2>
            <div>
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <div>
              <span>Delivery</span>
              <span>Calculated at demo checkout</span>
            </div>
            <div className="total">
              <span>Total</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <button className="btn btn-green" onClick={() => setCheckout(true)}>
              Demo checkout
            </button>
            <Link to="/shop">
              <ArrowLeft /> Continue shopping
            </Link>
            {checkout && (
              <div className="demo-notice">
                <b>Demo checkout</b>
                <p>
                  No payment or order will be processed. This storefront is a client presentation
                  prototype.
                </p>
                <button onClick={() => setCheckout(false)}>Got it</button>
              </div>
            )}
          </aside>
        </div>
      ) : (
        <div className="empty-state cart-empty">
          <div>
            <ShoppingBag />
          </div>
          <h2>Your basket is feeling light</h2>
          <p>Add some colour, crunch and fresh goodness.</p>
          <Link to="/shop" className="btn btn-green">
            Shop fresh picks
          </Link>
        </div>
      )}
    </section>
  );
}
