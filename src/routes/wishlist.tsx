import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { ProductGrid } from "@/components/storefront";
import { products } from "@/data/store";
import { useStore } from "@/store/StoreContext";

export const Route = createFileRoute("/wishlist")({ component: Wishlist });
function Wishlist() {
  const { wishlist } = useStore();
  const items = products.filter((p) => wishlist.includes(p.id));
  return (
    <section className="wishlist-page container-wide section-pad">
      <div className="simple-page-title">
        <span className="eyebrow">Saved for later</span>
        <h1>Your wishlist</h1>
        <p>Keep the freshest ideas close at hand.</p>
      </div>
      {items.length ? (
        <ProductGrid items={items} />
      ) : (
        <div className="empty-state">
          <div>
            <Heart />
          </div>
          <h2>Nothing saved yet</h2>
          <p>Tap the heart on any product you want to remember.</p>
          <Link to="/shop" className="btn btn-green">
            Find your favourites
          </Link>
        </div>
      )}
    </section>
  );
}
