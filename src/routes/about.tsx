import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Leaf } from "lucide-react";
import { reveal } from "@/components/storefront";

export const Route = createFileRoute("/about")({ component: About });
function About() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero-copy">
          <span className="eyebrow eyebrow-light">A fresher everyday</span>
          <h1>Fruit should feel like the best part of your day.</h1>
          <p>
            Nira is a temporary presentation brand imagined for modern Indian routines—colourful,
            uncomplicated and always led by what’s fresh.
          </p>
        </div>
      </section>
      <section className="about-story container-wide section-pad">
        <motion.div {...reveal}>
          <span className="eyebrow">Our point of view</span>
          <h2>Less fuss. More fruit.</h2>
          <p>
            We believe everyday fruit shopping can be both practical and beautiful. That means whole
            fruit selected with care, bowls prepared for busy days, platters worth sharing, and
            treats that keep fruit at the centre.
          </p>
          <p>
            This concept is designed around clarity: see what looks good, understand what you’re
            buying, and move easily from discovery to basket.
          </p>
          <Link to="/shop" className="btn btn-green">
            Explore the fresh edit <ArrowRight />
          </Link>
        </motion.div>
        <motion.div {...reveal} className="about-collage">
          <img
            src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1000&q=88"
            alt="Colourful fresh fruit"
          />
          <img
            src="https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=700&q=88"
            alt="Fresh fruit bowl"
          />
          <span>
            <Leaf /> Naturally joyful
          </span>
        </motion.div>
      </section>
      <section className="manifesto">
        <div className="container-wide">
          <span>01 · Seasonal</span>
          <span>02 · Vibrant</span>
          <span>03 · Convenient</span>
          <span>04 · Thoughtful</span>
        </div>
      </section>
      <section className="about-note section-pad container-wide">
        <span className="eyebrow">A note on this demo</span>
        <h2>Built to imagine what’s possible.</h2>
        <p>
          Nira Fruit Co. is an easily replaceable working brand for a client presentation. Product
          information, prices and contact details are illustrative, and no real orders are accepted.
        </p>
      </section>
    </>
  );
}
