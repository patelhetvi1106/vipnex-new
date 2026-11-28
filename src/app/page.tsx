"use client";

import { useEffect, useMemo, useState } from "react";

const demoNumbers = [
  { number: "99999 99999", price: "₹2,50,000", category: "Diamond", tag: "EXCLUSIVE" },
  { number: "88888 88888", price: "₹1,80,000", category: "Diamond", tag: "RARE" },
  { number: "77777 77777", price: "₹95,000", category: "Gold", tag: "POPULAR" },
  { number: "90909 90909", price: "₹65,000", category: "Gold", tag: "TRENDING" },
  { number: "98765 43210", price: "₹35,000", category: "Premium", tag: "SPECIAL" },
  { number: "90000 11111", price: "₹25,000", category: "Premium", tag: "NEW" },
];

const categories = ["All Numbers", "Diamond", "Gold", "Premium"];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Numbers");
  const [numbers, setNumbers] = useState(demoNumbers);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("vipnex_numbers");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          const availableNumbers = parsed
            .filter((item) => item.status === "AVAILABLE")
            .map((item) => ({
              number: item.number,
              price: Number(item.price).toLocaleString("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }),
              category: item.category,
              tag: item.featured ? "EXCLUSIVE" : "AVAILABLE",
            }));

          setNumbers(availableNumbers);
        }
      }
    } catch {
      console.error("Could not load VIP numbers.");
    }
  }, []);

  const filteredNumbers = useMemo(() => {
    return numbers.filter((item) => {
      const matchesSearch = item.number.replace(/\s/g, "").includes(search.replace(/\s/g, ""));
      const matchesCategory = category === "All Numbers" || item.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <main>
      <div className="top-strip">
        <span>✦ Welcome to VIPNEX – Your Destination for Exclusive Numbers ✦</span>
      </div>

      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">V</span>
          <span>VIP<span className="gold-text">NEX</span><small>THE ART OF EXCLUSIVITY</small></span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#collections">Collections</a>
          <a href="#numbers">VIP Numbers</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-button" href="#numbers">Explore Numbers <span>↗</span></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="eyebrow"><span /> EXCLUSIVE • PREMIUM • YOUR IDENTITY</div>
          <h1>
            Make Your Number
            <br />
            <span>Unforgettable.</span>
          </h1>
          <p className="hero-description">
            Your mobile number is more than just digits.
            Make a statement with an extraordinary VIP number
            that reflects your personality and prestige.
          </p>

          <div className="hero-actions">
            <a href="#numbers" className="gold-button">Explore VIP Numbers <span>→</span></a>
            <a href="#collections" className="outline-button">Discover Collections</a>
          </div>

          <div className="hero-stats">
            <div><strong>EXCLUSIVE</strong><span>Number Collections</span></div>
            <div><strong>PREMIUM</strong><span>Quality Selection</span></div>
            <div><strong>PERSONAL</strong><span>Unique Identity</span></div>
          </div>
        </div>

        <div className="hero-art">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="gold-medallion">
            <span className="medallion-star">✦</span>
            <span className="medallion-label">THE VIP COLLECTION</span>
            <strong>VIP</strong>
            <span className="medallion-line" />
            <span className="medallion-bottom">YOUR NUMBER. YOUR STATUS.</span>
          </div>
          <div className="floating-card floating-top">✦ &nbsp; PREMIUM SELECTION</div>
          <div className="floating-card floating-bottom">♛ &nbsp; STAND OUT FROM THE CROWD</div>
        </div>
      </section>

      <section className="trust-bar">
        <div><span>✦</span> Exclusive Number Collections</div>
        <div><span>♛</span> Premium Selection</div>
        <div><span>◇</span> Unique Number Patterns</div>
        <div><span>✓</span> Personal Assistance</div>
      </section>

      <section className="collections section" id="collections">
        <div className="section-heading">
          <span className="section-kicker">FIND YOUR SIGNATURE NUMBER</span>
          <h2>Explore Our <span>Collections</span></h2>
          <p>Discover a number that is truly yours.</p>
        </div>

        <div className="collection-grid">
          <button className="collection-card diamond" onClick={() => { setCategory("Diamond"); document.getElementById("numbers")?.scrollIntoView({ behavior: "smooth" }); }}>
            <span className="collection-symbol">✧</span>
            <span className="collection-label">THE ELITE COLLECTION</span>
            <strong>Diamond</strong>
            <span className="collection-description">Rare. Remarkable. Extraordinary.</span>
            <span className="collection-arrow">Explore Collection ↗</span>
          </button>

          <button className="collection-card gold" onClick={() => { setCategory("Gold"); document.getElementById("numbers")?.scrollIntoView({ behavior: "smooth" }); }}>
            <span className="collection-symbol">♛</span>
            <span className="collection-label">THE PRESTIGE COLLECTION</span>
            <strong>Gold</strong>
            <span className="collection-description">A touch of timeless elegance.</span>
            <span className="collection-arrow">Explore Collection ↗</span>
          </button>

          <button className="collection-card premium" onClick={() => { setCategory("Premium"); document.getElementById("numbers")?.scrollIntoView({ behavior: "smooth" }); }}>
            <span className="collection-symbol">◇</span>
            <span className="collection-label">THE SIGNATURE COLLECTION</span>
            <strong>Premium</strong>
            <span className="collection-description">Distinctive numbers. Your identity.</span>
            <span className="collection-arrow">Explore Collection ↗</span>
          </button>
        </div>
      </section>

      <section className="numbers-section section" id="numbers">
        <div className="section-heading">
          <span className="section-kicker">HANDPICKED FOR YOU</span>
          <h2>Featured <span>VIP Numbers</span></h2>
          <p>Find the perfect pattern that makes you stand out.</p>
        </div>

        <div className="number-toolbar">
          <div className="search-box">
            <span>⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your lucky number..."
              aria-label="Search VIP numbers"
            />
          </div>
          <div className="category-filters">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "filter active" : "filter"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="number-grid">
          {filteredNumbers.map((item) => (
            <article className="number-card" key={item.number}>
              <div className="number-card-top">
                <span className="number-tag">{item.tag}</span>
                <span className="number-category">{item.category}</span>
              </div>
              <div className="number-icon">✧</div>
              <div className="mobile-number">{item.number}</div>
              <div className="number-price-label">ASKING PRICE</div>
              <div className="number-price">{item.price}</div>
              <a
                className="number-enquiry"
                href={`https://wa.me/?text=${encodeURIComponent(`Hello VIPNEX, I am interested in ${item.number}. Please share details.`)}`}
                target="_blank"
                rel="noreferrer"
              >
                Enquire Now <span>↗</span>
              </a>
            </article>
          ))}
        </div>

        {filteredNumbers.length === 0 && (
          <div className="empty-state">No matching numbers found. Try another search.</div>
        )}

        <p className="demo-note">Demo collection – sample numbers and prices. Live inventory will be connected to the Admin Panel.</p>
      </section>

      <section className="about-section" id="about">
        <div className="about-emblem">V<span>✦</span></div>
        <div>
          <span className="section-kicker">MORE THAN JUST A NUMBER</span>
          <h2>Your Identity.<br /><span>Your Signature.</span></h2>
          <p>At VIPNEX, we believe the right number makes a lasting impression. Explore distinctive number patterns and find one that feels uniquely yours.</p>
          <a href="#numbers" className="gold-button">Find Your Number →</a>
        </div>
      </section>

      <section className="contact-section section" id="contact">
        <span className="section-kicker">LET'S FIND YOUR NUMBER</span>
        <h2>Ready to Make a <span>Statement?</span></h2>
        <p>Connect with our team for availability, pricing and assistance.</p>
        <a href="mailto:info@vipnex.com" className="gold-button">Contact VIPNEX ↗</a>
        <small>Replace this demo email with your official business contact before launch.</small>
      </section>

      <footer className="footer">
        <a href="#home" className="brand footer-brand">
          <span className="brand-icon">V</span>
          <span>VIP<span className="gold-text">NEX</span><small>THE ART OF EXCLUSIVITY</small></span>
        </a>
        <p>Make every digit count.</p>
        <span className="copyright">© 2026 VIPNEX. All rights reserved.</span>
      </footer>
    </main>
  );
}
