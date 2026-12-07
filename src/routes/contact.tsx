import { createFileRoute } from "@tanstack/react-router";
import { Check, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/contact")({ component: Contact });
function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <section className="contact-page">
      <div className="contact-intro">
        <span className="eyebrow eyebrow-light">We’re here to help</span>
        <h1>Let’s talk fresh.</h1>
        <p>
          Questions about a product or this presentation concept? Drop us a note and we’ll point you
          in the right direction.
        </p>
        <div className="contact-details">
          <div>
            <Mail />
            <span>
              <small>Email</small>hello@nirafruit.demo
            </span>
          </div>
          <div>
            <Phone />
            <span>
              <small>Phone</small>+91 00000 00000
            </span>
          </div>
          <div>
            <MapPin />
            <span>
              <small>Studio</small>Mumbai, India
            </span>
          </div>
        </div>
      </div>
      <div className="contact-form-wrap">
        {sent ? (
          <div className="form-success">
            <Check />
            <span className="eyebrow">Message received</span>
            <h2>Thanks for saying hello.</h2>
            <p>This is a demo confirmation—no message was transmitted.</p>
            <button className="btn btn-green" onClick={() => setSent(false)}>
              Send another note
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={submit}>
            <span className="eyebrow">Send a note</span>
            <h2>How can we help?</h2>
            <div className="form-row">
              <label>
                First name
                <input required placeholder="Your first name" />
              </label>
              <label>
                Last name
                <input required placeholder="Your last name" />
              </label>
            </div>
            <label>
              Email address
              <input type="email" required placeholder="you@example.com" />
            </label>
            <label>
              Topic
              <select defaultValue="">
                <option value="" disabled>
                  Choose a topic
                </option>
                <option>Product question</option>
                <option>Order demo</option>
                <option>Client presentation</option>
                <option>Something else</option>
              </select>
            </label>
            <label>
              Your message
              <textarea required rows={5} placeholder="Tell us a little more…" />
            </label>
            <button className="btn btn-green">Send message</button>
            <small>Demo form only. Nothing is transmitted or stored.</small>
          </form>
        )}
      </div>
    </section>
  );
}
