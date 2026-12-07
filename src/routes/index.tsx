import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Leaf,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { categories, products } from "@/data/store";
import { ProductGrid, reveal, SectionHeading } from "@/components/storefront";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nira Fruit Co. | Premium fresh fruit, bowls & juices" },
      {
        name: "description",
        content:
          "Shop vibrant fresh fruit, handcrafted bowls, platters and juices with Nira Fruit Co.",
      },
    ],
  }),
  component: Home,
});

const heroSlides = [
  {
    eyebrow: "Fresh & seasonal",
    title: "Freshness You Can Taste.",
    text: "Discover delicious fresh fruits, handcrafted fruit bowls and irresistible fruit-based treats.",
    image:
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=2200&q=90",
    color: "#f4a62e",
  },
  {
    eyebrow: "Cut fresh today",
    title: "A brighter way to snack.",
    text: "Colourful bowls and abundant platters, washed, cut and beautifully prepared for everyday ease.",
    image:
      "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=2200&q=90",
    color: "#d94b50",
  },
  {
    eyebrow: "A little indulgence",
    title: "Fresh Meets Delicious.",
    text: "Luscious fruit dipped in smooth chocolate—made for the moments that call for something extra.",
    image:
      "https://images.unsplash.com/photo-1518635017498-87f514b751ba?auto=format&fit=crop&w=2200&q=90",
    color: "#7b4032",
  },
];

function Home() {
  const [slide, setSlide] = useState(0);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => setSlide((v) => (v + 1) % heroSlides.length), 6500);
    return () => clearInterval(id);
  }, [reduceMotion]);
  const hero = heroSlides[slide];
  return (
    <>
      <section className="hero">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            className="hero-bg"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75 }}
            style={{
              backgroundImage: `linear-gradient(90deg, rgba(20,42,28,.78) 0%, rgba(20,42,28,.45) 44%, rgba(20,42,28,.05) 75%), url(${hero.image})`,
            }}
          />
        </AnimatePresence>
        <div className="hero-content container-wide">
          <AnimatePresence mode="wait">
            <motion.div
              key={`copy-${slide}`}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.55 }}
            >
              <span className="hero-eyebrow">
                <i style={{ background: hero.color }} />
                {hero.eyebrow}
              </span>
              <h1>{hero.title}</h1>
              <p>{hero.text}</p>
              <div className="hero-buttons">
                <Link to="/shop" reloadDocument className="btn btn-yellow">
                  Shop now <ArrowRight />
                </Link>
                <Link to="/category/fruit-bowls" reloadDocument className="btn btn-light">
                  Explore products
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="hero-controls">
          <button onClick={() => setSlide((slide + 2) % 3)}>
            <ChevronLeft />
          </button>
          <div>
            {heroSlides.map((_, i) => (
              <button
                key={i}
                className={slide === i ? "active" : ""}
                onClick={() => setSlide(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
          <button onClick={() => setSlide((slide + 1) % 3)}>
            <ChevronRight />
          </button>
        </div>
        <div className="hero-fresh-card">
          <Leaf />
          <div>
            <small>Picked with care</small>
            <strong>Fresh, vibrant, joyful.</strong>
          </div>
        </div>
      </section>

      <section className="category-section section-pad container-wide">
        <SectionHeading
          eyebrow="Find your favourite"
          title="Shop by category"
          text="From whole fruit to ready-to-eat goodness, there’s a fresh pick for every part of your day."
          action={
            <Link to="/shop" reloadDocument className="arrow-link">
              See all products <ArrowRight />
            </Link>
          }
        />
        <div className="category-grid">
          {categories.map((cat, i) => (
            <motion.div
              {...reveal}
              transition={{ delay: i * 0.04 }}
              key={cat.slug}
              className="category-card"
            >
              <Link to="/category/$category" params={{ category: cat.slug }} reloadDocument>
                <img src={cat.image} alt={cat.name} loading="lazy" />
                <span>
                  {cat.name}
                  <ArrowRight />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bestsellers section-pad">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Loved right now"
            title="The fresh list"
            text="Our most tempting picks, selected for flavour, colour and everyday delight."
            action={
              <Link to="/shop" reloadDocument className="arrow-link">
                Shop the full edit <ArrowRight />
              </Link>
            }
          />
          <ProductGrid items={products.slice(0, 8)} />
        </div>
      </section>

      <section className="seasonal-section section-pad container-wide">
        <motion.div {...reveal} className="seasonal-image">
          <img
            src="https://images.unsplash.com/photo-1591073113125-e46713c829ed?auto=format&fit=crop&w=1400&q=88"
            alt="Fresh seasonal mangoes"
            loading="lazy"
          />
          <span className="image-note">
            Mango season
            <br />
            <b>at its golden best</b>
          </span>
        </motion.div>
        <motion.div {...reveal} className="seasonal-copy">
          <span className="eyebrow">In season, in India</span>
          <h2>Fresh Picks for Every Season.</h2>
          <p>
            Nature keeps the menu interesting. We follow the Indian harvest calendar to bring
            forward fruit when it’s at its most expressive.
          </p>
          <div className="season-chips">
            {[
              "Mango",
              "Strawberry",
              "Watermelon",
              "Guava",
              "Chikoo",
              "Pomegranate",
              "Grapes",
              "Pineapple",
            ].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          <Link to="/category/seasonal-fruits" reloadDocument className="btn btn-green">
            Explore seasonal fruits <ArrowRight />
          </Link>
        </motion.div>
      </section>

      <section className="bowls-feature">
        <div className="container-wide bowls-inner">
          <motion.div {...reveal} className="bowls-copy">
            <span className="eyebrow eyebrow-light">Washed. Cut. Ready.</span>
            <h2>Goodness in Every Bite.</h2>
            <p>
              Fresh fruit bowls and abundant platters make everyday colour effortless—from desk-side
              snacks to family sharing.
            </p>
            <Link to="/category/fruit-bowls" reloadDocument className="btn btn-yellow">
              Discover bowls & platters <ArrowRight />
            </Link>
          </motion.div>
          <motion.div {...reveal} className="bowls-images">
            <img
              className="bowl-main"
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=88"
              alt="Fresh fruit platter"
              loading="lazy"
            />
            <img
              className="bowl-small"
              src="https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=700&q=88"
              alt="Fruit bowl"
              loading="lazy"
            />
            <span>
              Prepared
              <br />
              <strong>fresh today</strong>
            </span>
          </motion.div>
        </div>
      </section>

      <section className="chocolate-feature section-pad container-wide">
        <motion.div {...reveal} className="choc-copy">
          <span className="eyebrow">Fruit, with a twist</span>
          <h2>Fresh Meets Delicious.</h2>
          <p>
            Ripe strawberries, banana and pineapple meet velvety chocolate in an edit that’s equal
            parts fresh and indulgent.
          </p>
          <Link to="/shop" reloadDocument className="btn btn-cream">
            Explore collection <ArrowRight />
          </Link>
        </motion.div>
        <motion.div {...reveal} className="choc-image">
          <img
            src="https://images.unsplash.com/photo-1518635017498-87f514b751ba?auto=format&fit=crop&w=1400&q=90"
            alt="Chocolate dipped strawberries"
            loading="lazy"
          />
        </motion.div>
      </section>

      <section className="values section-pad container-wide">
        <SectionHeading eyebrow="The Nira way" title="Freshness, thoughtfully handled" />
        <div className="value-grid">
          {[
            [
              Leaf,
              "Freshly Selected Fruits",
              "Chosen for ripeness, colour and the joy of a really good bite.",
            ],
            [
              Droplets,
              "Quality Ingredients",
              "Simple, recognisable ingredients that let fresh fruit lead.",
            ],
            [
              ShieldCheck,
              "Hygienic Preparation",
              "Prepared with mindful processes for a clean, confident experience.",
            ],
            [
              PackageCheck,
              "Convenient Shopping",
              "Easy-to-browse picks for whole fruit, quick snacks and sharing.",
            ],
          ].map(([Icon, title, text], i) => {
            const I = Icon as typeof Leaf;
            return (
              <motion.div {...reveal} transition={{ delay: i * 0.08 }} key={String(title)}>
                <I />
                <h3>{String(title)}</h3>
                <p>{String(text)}</p>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
