import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, ChevronRight, Minus, Plus, ShoppingBag, X, ZoomIn } from "lucide-react";
import { useState } from "react";
import { formatPrice, products } from "@/data/store";
import { ProductGrid, SectionHeading } from "@/components/storefront";
import { useStore } from "@/store/StoreContext";

export const Route = createFileRoute("/product/$slug")({ component: ProductPage });
function ProductPage() {
  const { slug } = Route.useParams();
  const product = products.find((p) => p.slug === slug);
  const [image, setImage] = useState(0);
  const [variant, setVariant] = useState(0);
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [summary, setSummary] = useState(false);
  const { addToCart } = useStore();
  if (!product)
    return (
      <div className="empty-state page-empty">
        <h1>Fresh pick not found</h1>
        <Link to="/shop" className="btn btn-green">
          <ArrowLeft /> Back to shop
        </Link>
      </div>
    );
  const unitPrice = product.price * product.variants[variant].multiplier;
  const related = products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category || p.categoryLabel === product.categoryLabel),
    )
    .slice(0, 4);
  const fallbackRelated =
    related.length < 4
      ? [
          ...related,
          ...products
            .filter((p) => p.id !== product.id && !related.includes(p))
            .slice(0, 4 - related.length),
        ]
      : related;
  return (
    <>
      <div className="breadcrumbs container-wide">
        <Link to="/">Home</Link>
        <ChevronRight />
        <Link to="/shop">Shop</Link>
        <ChevronRight />
        <span>{product.name}</span>
      </div>
      <section className="product-detail container-wide">
        <div className="gallery">
          <div className="gallery-thumbs">
            {product.gallery.map((src, i) => (
              <button className={image === i ? "active" : ""} onClick={() => setImage(i)} key={src}>
                <img src={src} alt={`${product.name} view ${i + 1}`} />
              </button>
            ))}
          </div>
          <motion.button className="gallery-main" onClick={() => setZoom(true)} whileHover="hover">
            <motion.img
              key={image}
              src={product.gallery[image]}
              alt={product.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              variants={{ hover: { scale: 1.08 } }}
              transition={{ duration: 0.45 }}
            />
            <span>
              <ZoomIn /> Click to zoom
            </span>
          </motion.button>
        </div>
        <div className="product-copy">
          <span className="eyebrow">{product.categoryLabel}</span>
          {product.badge && <span className="detail-badge">{product.badge}</span>}
          <h1>{product.name}</h1>
          <div className="detail-price">
            {formatPrice(unitPrice)}{" "}
            {product.oldPrice && variant === 0 && <del>{formatPrice(product.oldPrice)}</del>}
            <small>Inclusive of all taxes</small>
          </div>
          <p className="detail-desc">{product.description}</p>
          <div className="detail-rule" />
          <div className="option-block">
            <label>
              Choose size <span>{product.variants[variant].label}</span>
            </label>
            <div className="variant-row">
              {product.variants.map((v, i) => (
                <button
                  className={variant === i ? "selected" : ""}
                  onClick={() => setVariant(i)}
                  key={v.label}
                >
                  <span>{v.label}</span>
                  <small>{formatPrice(product.price * v.multiplier)}</small>
                </button>
              ))}
            </div>
          </div>
          <div className="option-block">
            <label>Quantity</label>
            <div className="detail-quantity">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>
                <Minus />
              </button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}>
                <Plus />
              </button>
            </div>
          </div>
          <div className="detail-actions">
            <button className="btn btn-green" onClick={() => addToCart(product, variant, qty)}>
              <ShoppingBag /> Add to basket · {formatPrice(unitPrice * qty)}
            </button>
            <button className="btn btn-outline" onClick={() => setSummary(true)}>
              Buy now
            </button>
          </div>
          <div className="product-facts">
            <div>
              <Check />
              <span>
                <strong>Ingredients</strong>
                {product.ingredients}
              </span>
            </div>
            <div>
              <Check />
              <span>
                <strong>Storage</strong>
                {product.storage}
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="related section-pad container-wide">
        <SectionHeading eyebrow="You may also like" title="Keep exploring fresh" />
        <ProductGrid items={fallbackRelated} />
      </section>
      <AnimatePresence>
        {zoom && (
          <motion.div
            className="zoom-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoom(false)}
          >
            <button>
              <X />
            </button>
            <motion.img
              src={product.gallery[image]}
              alt={product.name}
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {summary && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSummary(false)}
          >
            <motion.div
              className="order-summary"
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSummary(false)}>
                <X />
              </button>
              <span className="eyebrow">Demonstration only</span>
              <h2>Order summary</h2>
              <p>This preview does not start a real payment or place an order.</p>
              <div className="summary-product">
                <img src={product.image} alt="" />
                <div>
                  <strong>{product.name}</strong>
                  <small>
                    {product.variants[variant].label} · Qty {qty}
                  </small>
                </div>
                <b>{formatPrice(unitPrice * qty)}</b>
              </div>
              <div className="summary-total">
                <span>Demo total</span>
                <strong>{formatPrice(unitPrice * qty)}</strong>
              </div>
              <button
                className="btn btn-green"
                onClick={() => {
                  addToCart(product, variant, qty);
                  setSummary(false);
                }}
              >
                Add to basket instead
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
