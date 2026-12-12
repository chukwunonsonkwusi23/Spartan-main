import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const deployments = [
  { title: "Corporate & institutional coverage", text: "Facility protection, access control and professional on-site security teams.", image: "/images/Men on suit 5.jpg" },
  { title: "Weddings & private events", text: "Discreet crowd management, VIP arrivals and controlled guest access.", image: "/images/Men on suit 7.jpg" },
  { title: "Executive protection", text: "Personal protection officers and coordinated close-protection operations.", image: "/images/Men on suit 11.jpg" },
  { title: "Airport & secure mobility", text: "Meet-and-greet, route planning and security-supported executive transport.", image: "/images/spartan 3.jpg" },
  { title: "High-profile gatherings", text: "Visible presence and rapid incident response for premium events.", image: "/images/Men on suit 12.jpg" },
  { title: "Specialist team deployment", text: "Flexible teams for sensitive assignments and complex operational environments.", image: "/images/SPARTANS SECURITY.jpeg" }
];

export const metadata = {
  title: "Security Deployments & Portfolio | 300 Spartans",
  description: "View 300 Spartans security deployments across corporate assignments, private events, executive protection and secure mobility."
};

export default function DeploymentsPage() {
  return (
    <main>
      <section className="breadcrumb-row">
        <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Deployments</span></nav>
      </section>
      <section className="business-hero">
        <div className="business-hero-copy">
          <p>Operational experience</p>
          <h1>Our deployments.</h1>
          <p>Professional coverage demonstrated across corporate, private, executive and specialist assignments.</p>
          <Link href="/#request" className="primary-link">Discuss an assignment <ArrowRight size={17} /></Link>
        </div>
        <div className="business-hero-image">
          <Image src="/images/Men on suit 4.jpg" alt="300 Spartans security deployment" fill sizes="(max-width: 780px) 100vw, 52vw" priority />
        </div>
      </section>
      <section className="deployment-portfolio-grid">
        {deployments.map((item) => (
          <article className="portfolio-card" key={item.title}>
            <div className="portfolio-card-media"><Image src={item.image} alt={item.title} fill sizes="(max-width: 780px) 100vw, 33vw" /></div>
            <div className="portfolio-card-copy"><h3>{item.title}</h3><p>{item.text}</p></div>
          </article>
        ))}
      </section>
    </main>
  );
}
