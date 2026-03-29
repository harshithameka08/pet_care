import React, { useEffect } from 'react';
import './index.css';
import heroImage from './assets/hero.image.png';
import logo from './assets/home.logo.png';
import awardImg from './assets/award-winning.png';
import expertImg from './assets/certified-experts.png';
import groomImg from './assets/premium-grooming.png';
import vetImg from './assets/veterinary-care.png';
import stressFreeImg from './assets/stress-free-care.png';
import bookingImg from './assets/smart-booking.png';
import trainingImg from './assets/smart-training.png';
import boardingImg from './assets/luxury-boarding.png';
import appImg from './assets/petdog.png';
import pfpImg from './assets/thomas-daniel.png';
import ellipseBlur from './assets/ellipse.blur.png';
import bookingBg from './assets/booking-bg.png';

const Navbar = () => (
  <header>
    <div className="container nav-content">
      <div className="logo">
        <img src={logo} alt="PetPlay" height="55" />
      </div>
      <nav>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#reviews">Reviews</a></li>
          <li><a href="#contact">Contact Us</a></li>
        </ul>
      </nav>
      <button className="btn-primary">Book Now</button>
    </div>
  </header>
);

const App = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.animate-box, .section-head h2, .section-head p, .hero-text > *, .service-card, .why-card, .test-card, .appointment-image, .form-wrapper > *');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container hero-content">
          <div className="hero-bg-blur">
            <img src={ellipseBlur} alt="" />
          </div>
          <div className="hero-text">
            <span className="hero-badge">✨ Trusted By 5,000+ Pet Parents</span>
            <h1>Expert Pet Care For Your <br /> <span>Furry Friends</span></h1>
            <p>
              Find the right doctor, book in seconds, and get expert care — all from 
              one app. Skip the lines and experience healthcare booking reimagined for 2025.
            </p>
            <button className="btn-primary">BOOK APPOINTMENT</button>
          </div>
          <div className="hero-image">
            <img src={heroImage} alt="Happy Pet Owners" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services">
        <div className="container">
          <div className="section-head">
            <span className="services-badge">Premium Services</span>
            <h2>Our Pet Care Services</h2>
            <p>Comprehensive care solutions designed with love and expertise for your furry family members.</p>
          </div>
          <div className="services-grid">
            {[
              { img: vetImg, title: 'Veterinary Care', desc: 'Expert health checkups and medical care with state-of-the-art equipment.' },
              { img: groomImg, title: 'Premium Grooming', desc: 'Luxury spa treatments and professional grooming for a showcase-worthy pet.' },
              { img: trainingImg, title: 'Smart Training', desc: 'Personalized behavior training using modern, positive reinforcement methods.' },
              { img: boardingImg, title: 'Luxury Boarding', desc: '5-star accommodation with 24/7 monitoring and personalized care plans.' }
            ].map((s, i) => (
              <div key={i} className={`service-card delay-${i + 1}`}>
                <div className="icon-box">
                  <img src={s.img} alt={s.title} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ backgroundColor: '#FDFCFB' }}>
        <div className="container">
          <div className="section-head why-us-head">
            <h2>Why Pet Parents Choose Us</h2>
            <p>We're not just a pet care service - we're your pet's second family.</p>
          </div>
          <div className="why-grid">
            {[
              { img: expertImg, title: 'Certified Experts', desc: 'Licensed veterinarians and certified groomers with 10+ years experience.' },
              { img: stressFreeImg, title: 'Stress-Free Care', desc: 'Gentle, loving approach that makes your pets feel safe and comfortable.' },
              { img: bookingImg, title: 'Smart Booking', desc: 'AI-powered scheduling with real-time updates and reminders.' },
              { img: awardImg, title: 'Award Winning', desc: 'Recognized as the #1 pet care service with 5,000+ happy customers.' }
            ].map((w, i) => (
              <div key={i} className={`why-card delay-${i + 1}`}>
                <div className="why-icon-box" style={{ backgroundImage: `url(${bookingBg})` }}>
                  <img src={w.img} alt={w.title} />
                </div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <div className="section-head">
            <h2>What Pet Parents Say</h2>
            <p>Real stories from our amazing community</p>
          </div>
          <div className="test-slider-container">
            <div className="test-track">
              {[1, 2, 3, 1, 2, 3].map((_, i) => (
                <div key={i} className={`test-card delay-${(i % 3) + 1}`}>
                  <div className="test-user">
                    <img src={pfpImg} alt="Thomas daniel" />
                    <div className="user-info">
                      <h4>Thomas daniel</h4>
                      <div className="stars-row">
                        <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                      </div>
                    </div>
                  </div>
                  <p className="test-text">
                    Phosfluorescently synergize covalent outsourcing through functional strategic theme areas. 
                    Assertively scale strategic portals without distinctive relationships. Holisticly cultivate 
                    tactical e-services before fully researched sources.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Appointment CTA */}
      <section className="appointment-section">
        <div className="appointment-container">
          <div className="appointment-image">
            <img src={appImg} alt="Caring for a dog" />
          </div>
          <div className="appointment-form-side">
            <div className="form-wrapper">
              <h2>Book Your Pet's Appointment</h2>
              <p>Smart scheduling adapts to your busy lifestyle, helping you manage appointments and tasks effortlessly.</p>
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="form-group-line">
                  <input type="text" placeholder="Name" />
                </div>
                <div className="form-group-line">
                  <input type="email" placeholder="Email" />
                </div>
                <div className="form-group-line">
                  <input type="text" placeholder="Message" />
                </div>
                <button type="submit" className="btn-appointment-white">BOOK APPOINTMENT</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-site">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <img src={logo} alt="petsplay" height="60" />
            </div>
            <div className="footer-links-grid">
              <div className="footer-links-col">
                <ul>
                  <li><a href="#home">Home</a></li>
                  <li><a href="#services">Services</a></li>
                  <li><a href="#reviews">Reviews</a></li>
                  <li><a href="#about">About us</a></li>
                </ul>
              </div>
              <div className="footer-links-col">
                <ul>
                  <li><a href="#blogs">Blogs</a></li>
                  <li><a href="#faq">FAQs</a></li>
                  <li><a href="#refer">Refer and Earn</a></li>
                  <li><a href="#rules">House Rules</a></li>
                </ul>
              </div>
              <div className="footer-links-col">
                <ul>
                  <li><a href="#tc">T&C</a></li>
                  <li><a href="#privacy">Privacy Policy</a></li>
                  <li><a href="#careers">Careers</a></li>
                  <li><a href="#contact">Contact Us</a></li>
                </ul>
              </div>
              <div className="footer-links-col">
                <ul>
                  <li><a href="#covid">COVID-19</a></li>
                  <li><a href="#refunds">Refunds</a></li>
                  <li><a href="#partner">Partner With Us</a></li>
                  <li><a href="#cookie">Cookie Policy</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="copyright">Copyright © 2025 | All Rights Reserved by Telimedx</p>
            <div className="footer-socials">
              <a href="#" aria-label="Facebook">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.729C24 .774 23.204 0 22.225 0z"/></svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
