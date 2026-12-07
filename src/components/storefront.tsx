import { AnimatePresence, motion } from "framer-motion";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  Leaf,
  MapPin,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { categories, formatPrice, products, type Product } from "@/data/store";
import { useStore } from "@/store/StoreContext";

export const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, ease: "easeOut" as const },
};

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  action,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
  action?: ReactNode;
}) {
  return (
    <motion.div {...reveal} className="section-heading">
      <div>
        <span className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</span>
        <h2 className={light ? "text-white" : ""}>{title}</h2>
        {text && <p className={light ? "text-white/70" : ""}>{text}</p>}
      </div>
      {action}
    </motion.div>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [pinOpen, setPinOpen] = useState(false);
  const [pin, setPin] = useState("400001");
  const navigate = useNavigate();
  const { itemCount, wishlist, setCartOpen } = useStore();
  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate({ to: "/shop", search: { q: search || undefined, category: undefined } });
  };
  const nav = [
    ["Home", "/"],
    ["Shop All", "/shop"],
    ["Fresh Fruits", "/category/fresh-fruits"],
    ["Exotic Fruits", "/category/exotic-fruits"],
    ["Fruit Bowls", "/category/fruit-bowls"],
  ];
  return (
    <>
      <div className="announcement">
        <Sparkles size={13} /> Freshly selected, beautifully prepared. Demo orders only.{" "}
        <span>Discover today’s picks</span>
      </div>
      <header className="site-header">
        <div className="header-main container-wide">
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu />
          </button>
          <Link to="/" reloadDocument className="brand" aria-label="Nira Fruit Co home">
            <span className="brand-mark">
              <Leaf />
            </span>
            <span>
              NIRA<small>FRUIT CO.</small>
            </span>
          </Link>
          <form className="header-search" onSubmit={submitSearch}>
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search mangoes, bowls, juices…"
              aria-label="Search products"
            />
            <button>Search</button>
          </form>
          <div className="header-actions">
            <div className="pin-wrap">
              <button className="icon-text" onClick={() => setPinOpen(!pinOpen)}>
                <MapPin size={20} />
                <span>
                  <small>Delivering to</small>
                  {pin}
                </span>
                <ChevronDown size={14} />
              </button>
              {pinOpen && (
                <div className="pin-popover">
                  <strong>Check your area</strong>
                  <p>Enter a delivery PIN for this demo.</p>
                  <div>
                    <input maxLength={6} defaultValue={pin} id="pin-input" />
                    <button
                      onClick={() => {
                        const value = (document.getElementById("pin-input") as HTMLInputElement)
                          ?.value;
                        if (value) setPin(value);
                        setPinOpen(false);
                      }}
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>
            <Link to="/wishlist" reloadDocument className="header-icon" aria-label="Wishlist">
              <Heart />
              <span>{wishlist.length}</span>
            </Link>
            <button
              className="header-icon"
              onClick={() => setCartOpen(true)}
              aria-label="Open cart"
            >
              <ShoppingBag />
              <span>{itemCount}</span>
            </button>
          </div>
        </div>
        <nav className="desktop-nav container-wide">
          {nav.map(([label, to]) => (
            <Link key={to} to={to} reloadDocument activeProps={{ className: "active" }}>
              {label}
            </Link>
          ))}
        </nav>
      </header>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              className="mobile-menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mobile-menu-head">
                <span className="brand">
                  NIRA <small>FRUIT CO.</small>
                </span>
                <button onClick={() => setMobileOpen(false)}>
                  <X />
                </button>
              </div>
              <form
                className="mobile-search"
                onSubmit={(e) => {
                  submitSearch(e);
                  setMobileOpen(false);
                }}
              >
                <Search size={18} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products"
                />
              </form>
              {nav.map(([label, to]) => (
                <Link key={to} to={to} reloadDocument onClick={() => setMobileOpen(false)}>
                  {label}
                  <ArrowRight size={16} />
                </Link>
              ))}
              <div className="mobile-menu-foot">
                <Link to="/about" reloadDocument>
                  Our story
                </Link>
                <Link to="/contact" reloadDocument>
                  Contact us
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWishlist, addToCart, setQuickView } = useStore();
  const saved = wishlist.includes(product.id);
  return (
    <motion.article className="product-card" {...reveal}>
      <div className="product-image-wrap">
        <Link to="/product/$slug" params={{ slug: product.slug }} reloadDocument>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          className={`wishlist-btn ${saved ? "saved" : ""}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart fill={saved ? "currentColor" : "none"} />
        </button>
        <button className="quick-view" onClick={() => setQuickView(product)}>
          Quick view
        </button>
      </div>
      <div className="product-info">
        <span>{product.categoryLabel}</span>
        <Link to="/product/$slug" params={{ slug: product.slug }} reloadDocument>
          <h3>{product.name}</h3>
        </Link>
        <p className="unit">{product.unit}</p>
        <div className="product-buy">
          <div>
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
          </div>
          <button onClick={() => addToCart(product)}>
            <Plus size={17} /> Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return items.length ? (
    <div className="product-grid">
      {items.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  ) : (
    <div className="empty-state">
      <Leaf />
      <h3>No fresh picks found</h3>
      <p>Try another search or remove a filter.</p>
      <Link to="/shop" reloadDocument className="btn btn-green">
        View all products
      </Link>
    </div>
  );
}

export function ProductListing({
  initialCategory,
  initialQuery = "",
}: {
  initialCategory?: string;
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory || "all");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(700);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filtered = useMemo(() => {
    const result = products.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        p.price <= maxPrice &&
        p.name.toLowerCase().includes(query.toLowerCase()),
    );
    return [...result].sort((a, b) =>
      sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : a.id - b.id,
    );
  }, [category, maxPrice, query, sort]);
  const filters = (
    <>
      <div className="filter-group">
        <h3>Categories</h3>
        <button className={category === "all" ? "selected" : ""} onClick={() => setCategory("all")}>
          All fresh picks <span>{products.length}</span>
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            className={category === c.slug ? "selected" : ""}
            onClick={() => setCategory(c.slug)}
          >
            {c.name}
            <span>{products.filter((p) => p.category === c.slug).length}</span>
          </button>
        ))}
      </div>
      <div className="filter-group price-filter">
        <h3>
          Price up to <b>{formatPrice(maxPrice)}</b>
        </h3>
        <input
          type="range"
          min="150"
          max="700"
          step="50"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
        />
        <div>
          <span>₹150</span>
          <span>₹700</span>
        </div>
      </div>
    </>
  );
  return (
    <div className="listing-layout container-wide">
      <aside className="filters desktop-filters">{filters}</aside>
      <div className="listing-main">
        <div className="listing-tools">
          <label className="listing-search">
            <Search size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search within products"
            />
          </label>
          <button className="mobile-filter-btn" onClick={() => setFiltersOpen(true)}>
            Filters <span>{category !== "all" ? 1 : 0}</span>
          </button>
          <div className="product-count">{filtered.length} products</div>
          <label className="sort-select">
            Sort by{" "}
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>
        <ProductGrid items={filtered} />
      </div>
      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            className="mobile-filter-panel"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
          >
            <div>
              <strong>Filter products</strong>
              <button onClick={() => setFiltersOpen(false)}>
                <X />
              </button>
            </div>
            {filters}
            <button className="btn btn-green" onClick={() => setFiltersOpen(false)}>
              Show {filtered.length} products
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQuantity, removeFromCart, subtotal } = useStore();
  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.button
            aria-label="Close cart"
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            className="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30 }}
          >
            <div className="drawer-head">
              <div>
                <span>Your basket</span>
                <h2>
                  {cart.length
                    ? `${cart.length} fresh pick${cart.length > 1 ? "s" : ""}`
                    : "Ready when you are"}
                </h2>
              </div>
              <button onClick={() => setCartOpen(false)}>
                <X />
              </button>
            </div>
            {cart.length ? (
              <>
                <div className="drawer-items">
                  {cart.map((item) => (
                    <div className="cart-line" key={`${item.product.id}-${item.variant}`}>
                      <img src={item.product.image} alt="" />
                      <div>
                        <Link
                          to="/product/$slug"
                          params={{ slug: item.product.slug }}
                          reloadDocument
                          onClick={() => setCartOpen(false)}
                        >
                          {item.product.name}
                        </Link>
                        <small>{item.product.variants[item.variant].label}</small>
                        <strong>
                          {formatPrice(
                            item.product.price * item.product.variants[item.variant].multiplier,
                          )}
                        </strong>
                        <div className="quantity">
                          <button
                            onClick={() =>
                              setQuantity(item.product.id, item.quantity - 1, item.variant)
                            }
                          >
                            <Minus />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() =>
                              setQuantity(item.product.id, item.quantity + 1, item.variant)
                            }
                          >
                            <Plus />
                          </button>
                        </div>
                      </div>
                      <button
                        className="line-remove"
                        onClick={() => removeFromCart(item.product.id, item.variant)}
                      >
                        <X />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="drawer-total">
                  <div>
                    <span>Subtotal</span>
                    <strong>{formatPrice(subtotal)}</strong>
                  </div>
                  <p>Taxes and delivery are calculated at demo checkout.</p>
                  <Link
                    to="/cart"
                    reloadDocument
                    className="btn btn-green"
                    onClick={() => setCartOpen(false)}
                  >
                    View basket <ArrowRight />
                  </Link>
                  <button className="text-link" onClick={() => setCartOpen(false)}>
                    Continue shopping
                  </button>
                </div>
              </>
            ) : (
              <div className="drawer-empty">
                <div>
                  <ShoppingBag />
                </div>
                <h3>Your basket is empty</h3>
                <p>Start with fruit picked at its freshest.</p>
                <button className="btn btn-green" onClick={() => setCartOpen(false)}>
                  Explore fresh picks
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export function QuickView() {
  const { quickView, setQuickView, addToCart } = useStore();
  const [variant, setVariant] = useState(0);
  return (
    <AnimatePresence>
      {quickView && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickView(null)}
        >
          <motion.div
            className="quick-modal"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={() => setQuickView(null)}>
              <X />
            </button>
            <img src={quickView.image} alt={quickView.name} />
            <div className="quick-content">
              <span className="eyebrow">{quickView.categoryLabel}</span>
              <h2>{quickView.name}</h2>
              <p>{quickView.description}</p>
              <div className="variant-row">
                {quickView.variants.map((v, i) => (
                  <button
                    className={variant === i ? "selected" : ""}
                    onClick={() => setVariant(i)}
                    key={v.label}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
              <div className="quick-price">
                {formatPrice(quickView.price * quickView.variants[variant].multiplier)}
              </div>
              <button
                className="btn btn-green"
                onClick={() => {
                  addToCart(quickView, variant);
                  setQuickView(null);
                }}
              >
                Add to basket <ShoppingBag />
              </button>
              <Link
                to="/product/$slug"
                params={{ slug: quickView.slug }}
                reloadDocument
                onClick={() => setQuickView(null)}
              >
                View full product details <ArrowRight />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="footer-news">
        <div>
          <span className="eyebrow eyebrow-light">The fresh note</span>
          <h2>Good fruit. Better days.</h2>
          <p>Seasonal picks, simple recipes and first tastes of what’s new.</p>
        </div>
        <form onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Your email address"
            aria-label="Email address"
            required
          />
          <button>
            Join us <ArrowRight />
          </button>
        </form>
      </div>
      <div className="footer-main container-wide">
        <div className="footer-brand">
          <Link to="/" reloadDocument className="brand">
            <span className="brand-mark">
              <Leaf />
            </span>
            <span>
              NIRA<small>FRUIT CO.</small>
            </span>
          </Link>
          <p>
            A modern Indian fruit shop for vibrant produce, freshly cut bowls and everyday treats.
          </p>
          <div className="fresh-note">
            <Check /> Prepared fresh for this demo
          </div>
        </div>
        <div>
          <h3>Shop</h3>
          <Link to="/shop" reloadDocument>
            All products
          </Link>
          <Link to="/category/fresh-fruits" reloadDocument>
            Fresh fruits
          </Link>
          <Link to="/category/fruit-bowls" reloadDocument>
            Fruit bowls
          </Link>
        </div>
        <div>
          <h3>Know Nira</h3>
          <Link to="/about" reloadDocument>
            Our story
          </Link>
          <Link to="/contact" reloadDocument>
            Contact us
          </Link>
          <Link to="/wishlist" reloadDocument>
            Your wishlist
          </Link>
          <Link to="/cart" reloadDocument>
            Your basket
          </Link>
        </div>
        <div>
          <h3>Here to help</h3>
          <p>hello@nirafruit.demo</p>
          <p>+91 00000 00000</p>
          <p>Mon–Sat · 9am–7pm</p>
          <p>Mumbai, India</p>
        </div>
      </div>
      <div className="footer-bottom container-wide">
        <span>© 2026 Nira Fruit Co. Presentation demo.</span>
        <span>No real orders or payments are processed.</span>
      </div>
    </footer>
  );
}
