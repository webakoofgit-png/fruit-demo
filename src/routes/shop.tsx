import { createFileRoute } from "@tanstack/react-router";
import { ProductListing } from "@/components/storefront";

type ShopSearch = { q?: string; category?: string };
export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => ({
    q: typeof search.q === "string" ? search.q : undefined,
    category: typeof search.category === "string" ? search.category : undefined,
  }),
  head: () => ({ meta: [{ title: "Shop all fresh picks | Nira Fruit Co." }] }),
  component: Shop,
});
function Shop() {
  const search = Route.useSearch();
  return (
    <>
      <div className="page-hero shop-hero">
        <span className="eyebrow eyebrow-light">The complete fresh edit</span>
        <h1>Find your kind of fresh.</h1>
        <p>Whole fruit, ready-to-eat bowls, vibrant platters and feel-good sips.</p>
      </div>
      <ProductListing initialCategory={search.category} initialQuery={search.q} />
    </>
  );
}
