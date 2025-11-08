import React from "react";
import "./App.css";
import QuoteBox from "./QuoteBox";

const App = () => {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Cancer Awareness & Support</h1>
          <p>Raising hope, increasing awareness and supporting every fighter ❤️</p>
        </div>
      </section>

      {/* QUOTE SECTION  */}
      <section className="quotes-section">
        <h2>Inspiring Quote</h2>
        <QuoteBox />
      </section>

      {/* CONTACT FORM */}
      <section className="contact-section">
        <h2>Contact Us</h2>
        <form className="contact-form">
          <input type="text" placeholder="Enter your name" required />
          <input type="email" placeholder="Enter your email" required />
          <textarea placeholder="Your message..." rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* FOOTER */}
      <footer>© 2025 Cancer Awareness & Support</footer>
    </div>
  );
};

export default App;
