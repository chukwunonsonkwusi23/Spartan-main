import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, CalendarDays, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Corporate Security Contracts | 300 Spartans",
  description: "Corporate security contracts, facility protection and long-term security partnerships across Nigeria."
};

export default function CorporatePage() {
  return (
    <main>
      <section className="breadcrumb-row"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Corporate contracts</span></nav></section>
      <section className="business-hero">
        <div className="business-hero-copy">
          <p>Corporate & institutional security</p>
          <h1>Protect operations. Strengthen continuity.</h1>
          <p>Long-term and project-based security partnerships for offices, commercial facilities, institutions and private operations.</p>
          <Link href="/#request" className="primary-link">Request corporate proposal <ArrowRight size={17} /></Link>
        </div>
        <div className="business-hero-image"><Image src="/images/Men on suit 6.jpg" alt="Corporate security professionals" fill sizes="(max-width: 780px) 100vw, 52vw" priority /></div>
      </section>
      <section className="business-grid">
        <article className="business-card"><Building2 size={28} /><h2>Facility protection</h2><p>Static and mobile teams, access control, patrol planning and supervised site operations.</p></article>
        <article className="business-card"><ShieldCheck size={28} /><h2>Executive protection</h2><p>Close-protection officers and secure movement planning for leaders, visitors and sensitive engagements.</p></article>
        <article className="business-card"><CalendarDays size={28} /><h2>Contract flexibility</h2><p>Retainer, temporary, event and renewal structures shaped around operational requirements.</p></article>
        <article className="business-card"><ShieldCheck size={28} /><h2>Accountability</h2><p>Clear reporting, responsive coordination and professional supervision from mobilisation through close-out.</p></article>
      </section>
    </main>
  );
}
