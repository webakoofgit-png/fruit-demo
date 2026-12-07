import { createFileRoute } from "@tanstack/react-router";
import { ProductListing } from "@/components/storefront";
import { categories } from "@/data/store";

export const Route = createFileRoute("/category/$category")({ component: CategoryPage });
function CategoryPage() {
  const { category } = Route.useParams();
  const details = categories.find((c) => c.slug === category);
  return (
    <>
      <div
        className="page-hero category-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(26,65,44,.88), rgba(26,65,44,.35)), url(${details?.image})`,
        }}
      >
        <span className="eyebrow eyebrow-light">Explore the collection</span>
        <h1>{details?.name || "Fresh Picks"}</h1>
        <p>Selected for flavour, freshness and everyday ease.</p>
      </div>
      <ProductListing initialCategory={category} />
    </>
  );
}
