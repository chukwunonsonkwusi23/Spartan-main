"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Camera,
  CarFront,
  Check,
  ChevronRight,
  Clock3,
  Globe2,
  Phone,
  ShieldCheck,
  Star,
  Users
} from "lucide-react";
import { serviceItems } from "./services/data";
import VideoShowcase from "./components/VideoShowcase";

const testimonials = [
  {
    quote: "The team delivered a calm, polished presence for our event and managed every arrival with precision.",
    name: "Fahreed Abiola",
    context: "Private event client",
    image: "/images/couple.jpg"
  },
  {
    quote: "Professional, responsive and highly dependable. Their secure mobility support improved our executive schedule.",
    name: "Sandra Okoye",
    context: "Corporate client",
    image: "/images/img.jpg"
  },
  {
    quote: "Every detail was handled discreetly. We had complete confidence knowing the Spartans team was in control.",
    name: "Jide Adams",
    context: "VIP transport client",
    image: "/images/family pic.jpg"
  },
  {
    quote: "I was impressed by the professionalism and attention to detail shown by the 300 Spartans team.",
    name: "Tunde Adams ",
    context: "VIP transport client",
    image: "/images/img6.jpg"
  },
  {
    quote: "They are the best when it comes to protection and services, i love their professionalism.",
    name: "Abiola Kolawole",
    context: "Corporate client",
    image: "/images/img4.jpg"
  },
  {
    quote: "One of the best Security services available.",
    name: "Sheriff Abubakar",
    context: "Corporate client",
    image: "/images/img3.jpg"
  },
  {
    quote: "Top notch professionalism. they are very good, i believe in the reviews.",
    name: "Eneh Amanda",
    context: "Personal security client",
    image: "/images/img2.jpg"
  },
  {
    quote: "Their services are wonderful. i paid for a job and i was satisfied with the overall services rendered.",
    name: "Okoro Emmanuel",
    context: "Private event client",
    image: "/images/img1.jpg"
  },
  {
    quote: "One of the best available.",
    name: "Chukwunonso Obiorah",
    context: "VIP transport client",
    image: "/images/img5.jpg"
  }
];

const deploymentItems = [
  { label: "Corporate assignments", image: "/images/Men on suit 5.jpg" },
  { label: "Weddings & private events", image: "/images/Men on suit 7.jpg" },
  { label: "Executive protection", image: "/images/Men on suit 11.jpg" },
  { label: "Secure mobility", image: "/images/spartan 3.jpg" }
];

function iconForService(slug) {
  if (slug.includes("mobility") || slug.includes("secure-mobility")) return CarFront;
  if (slug.includes("drone")) return Camera;
  if (slug.includes("training")) return Users;
  if (slug.includes("rental")) return CarFront;
  return ShieldCheck;
}

export default function Home() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [formStatus, setFormStatus] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    location: "",
    officers: "",
    duration: "",
    budget: "",
    message: ""
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((current) => (current + 1) % deploymentItems.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setFormStatus("");
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    const lines = [
      "Hello 300 Spartans, I would like to request a professional security quotation.",
      "",
      `Name: ${formData.name}`,
      `Phone / WhatsApp: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Service: ${formData.service}`,
      `Assignment date: ${formData.date}`,
      `Location: ${formData.location}`,
      `Officers required: ${formData.officers}`,
      `Duration: ${formData.duration}`,
      `Budget range: ${formData.budget || "Not provided"}`,
      `Message: ${formData.message}`
    ];
    setFormStatus("Preparing your WhatsApp enquiry...");
    window.open(
      `https://wa.me/2349064982248?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <>
      <main id="home">
        <section className="hero executive-hero">
          <div className="hero-copy">
            <span className="hero-kicker">Elite protection across Nigeria</span>
            <h1>Elite Security.<br />Exceptional Protection.</h1>
            <p>
              Professional bouncers, executive protection, CPO services, event security,
              secure mobility and premium transport—delivered with discipline, discretion and authority.
            </p>
            <div className="hero-actions">
              <Link href="#request" className="primary-link">Request professional quotation <ArrowRight size={17} /></Link>
              <a href="tel:+2349064982248" className="secondary-link"><Phone size={17} /> Call our team</a>
            </div>
            <div className="hero-trust">
              <span><Check size={15} /> Rapid mobilisation</span>
              <span><Check size={15} /> Lagos & nationwide</span>
              <span><Check size={15} /> Confidential service</span>
            </div>
          </div>
          <div className="hero-media">
            <Image src="/images/Men on suit 4.jpg" alt="300 Spartans executive security team" fill priority sizes="(max-width: 900px) 100vw, 48vw" />
            <div className="hero-media-panel">
              <ShieldCheck size={22} />
              <div><strong>Security that performs</strong><span>Vigilant. Reliable. Discreet.</span></div>
            </div>
          </div>
        </section>

        <section className="proof-strip" aria-label="Company highlights">
          <article><strong>24/7</strong><span>Responsive coordination</span></article>
          <article><strong>Elite</strong><span>Protection personnel</span></article>
          <article><strong>Nationwide</strong><span>Secure service coverage</span></article>
          <article><strong>Direct</strong><span>WhatsApp booking</span></article>
        </section>

        <section className="authority-section">
          <div className="authority-media">
            <Image src="/images/about us.jpeg" alt="300 Spartans operational leadership" fill sizes="(max-width: 900px) 100vw, 48vw" />
          </div>
          <div className="authority-copy">
            <span className="eyebrow">Built for high-consequence assignments</span>
            <h2>Control the risk.<br />Protect what matters.</h2>
            <p>
              We combine trained personnel, practical intelligence and disciplined field execution
              to protect people, property, reputations and operations.
            </p>
            <div className="authority-list">
              <div><span>01</span><div><strong>Purpose-built deployment</strong><p>Every assignment is assessed and tailored to your environment and risk profile.</p></div></div>
              <div><span>02</span><div><strong>Professional operational conduct</strong><p>Disciplined teams that remain visible, calm and effective under pressure.</p></div></div>
              <div><span>03</span><div><strong>Responsive communication</strong><p>Clear coordination from enquiry through mobilisation and close-out.</p></div></div>
            </div>
            <Link href="/about-us" className="text-link">Discover 300 Spartans <ArrowRight size={16} /></Link>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Our capabilities</span>
              <h2>Protection designed around your mission.</h2>
            </div>
            <Link href="/services" className="text-link">View all services <ArrowRight size={16} /></Link>
          </div>
          <div className="service-grid">
            {serviceItems.map((service) => {
              const Icon = iconForService(service.slug);
              return (
                <Link href={service.href} className="service-card" key={service.slug}>
                  <div className="service-card-media">
                    <Image src={service.image} alt={service.title} fill sizes="(max-width: 760px) 100vw, 33vw" />
                    <span><Icon size={20} /></span>
                  </div>
                  <div className="service-card-copy">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <span className="service-card-link">Explore service <ChevronRight size={15} /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="deployments-section">
          <div className="deployment-heading">
            <span className="eyebrow">Operational experience</span>
            <h2>Our deployments</h2>
            <p>Professional coverage for corporate, private, executive and specialist assignments.</p>
          </div>
          <div className="deployment-grid">
            {deploymentItems.map((item, index) => (
              <button
                type="button"
                className={index === slideIndex ? "deployment-card is-active" : "deployment-card"}
                key={item.label}
                onClick={() => setSlideIndex(index)}
              >
                <Image src={item.image} alt={item.label} fill sizes="(max-width: 760px) 100vw, 25vw" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
          <Link href="/deployments" className="primary-link">View deployment portfolio <ArrowRight size={17} /></Link>
        </section>

        <VideoShowcase />

        <section className="client-band">
          <div>
            <span className="eyebrow">Who we serve</span>
            <h2>Trusted delivery for demanding environments.</h2>
          </div>
          <div className="client-types">
            <span>Corporate & institutions</span>
            <span>VIP & executive clients</span>
            <span>Event planners</span>
            <span>International visitors</span>
          </div>
        </section>

        <section className="testimonials">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Client confidence</span>
              <h2>Professional service. Personal accountability.</h2>
            </div>
            <div className="rating-summary"><Star size={17} fill="currentColor" /><strong>Client feedback</strong></div>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article className="testimonial-card" key={item.name}>
                <div className="stars" aria-label="Five star feedback">
                  {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={14} fill="currentColor" />)}
                </div>
                <p>“{item.quote}”</p>
                <div className="testimonial-person">
                  <Image src={item.image} alt="" width={52} height={52} />
                  <span><strong>{item.name}</strong>{item.context}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contract-band">
          <div>
            <Globe2 size={30} />
            <span>International clients & corporate contracts</span>
            <h2>One trusted security partner, tailored to every assignment.</h2>
          </div>
          <div className="contract-actions">
            <Link href="/corporate" className="primary-link">Corporate enquiries <ArrowRight size={17} /></Link>
            <Link href="/international" className="secondary-link">International clients <Globe2 size={17} /></Link>
          </div>
        </section>

        <section className="request-section" id="request">
          <div className="request-copy">
            <span className="eyebrow">Secure your deployment</span>
            <h2>Request a professional security quotation.</h2>
            <p>Tell us what you need. Our team will prepare the right personnel, plan and quotation for your assignment.</p>
            <div className="contact-quick">
              <a href="tel:+2349064982248"><Phone size={18} /><span><small>Call</small>+234 906 498 2248</span></a>
              <a href="https://wa.me/2349064982248" target="_blank" rel="noreferrer"><Users size={18} /><span><small>WhatsApp</small>Direct response</span></a>
              <div><Clock3 size={18} /><span><small>Availability</small>24/7 coordination</span></div>
            </div>
          </div>
          <form onSubmit={handleFormSubmit} className="request-form">
            <div className="form-grid">
              <label><span>Your name *</span><input name="name" value={formData.name} onChange={handleInputChange} required placeholder="Full name" /></label>
              <label><span>Phone / WhatsApp *</span><input name="phone" value={formData.phone} onChange={handleInputChange} required placeholder="+234..." /></label>
              <label><span>Email address</span><input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="name@company.com" /></label>
              <label><span>Service required *</span><select name="service" value={formData.service} onChange={handleInputChange} required><option value="">Choose a service</option>{serviceItems.map((service) => <option value={service.title} key={service.slug}>{service.title}</option>)}</select></label>
              <label><span>Assignment date *</span><input type="date" name="date" value={formData.date} onChange={handleInputChange} required /></label>
              <label><span>Location *</span><input name="location" value={formData.location} onChange={handleInputChange} required placeholder="Venue or city" /></label>
              <label><span>Officers required</span><input name="officers" value={formData.officers} onChange={handleInputChange} placeholder="Estimated number" /></label>
              <label><span>Duration</span><input name="duration" value={formData.duration} onChange={handleInputChange} placeholder="Hours or days" /></label>
              <label className="full"><span>Budget range (optional)</span><select name="budget" value={formData.budget} onChange={handleInputChange}><option value="">Prefer not to say</option><option value="To be discussed">To be discussed</option><option value="Short-term assignment">Short-term assignment</option><option value="Recurring contract">Recurring contract</option></select></label>
              <label className="full"><span>Assignment details *</span><textarea name="message" value={formData.message} onChange={handleInputChange} required placeholder="Describe the assignment, schedule and any special requirements." /></label>
            </div>
            <button type="submit" className="primary-link">Send via WhatsApp <ArrowRight size={17} /></button>
            {formStatus && <p className="form-status" role="status">{formStatus}</p>}
          </form>
        </section>
      </main>
    </>
  );
}
