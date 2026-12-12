import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe2, Plane, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "International Client Security | 300 Spartans Nigeria",
  description: "Executive protection, secure airport pickup and professional security coordination for international visitors in Nigeria."
};

export default function InternationalPage() {
  return (
    <main>
      <section className="breadcrumb-row"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>International clients</span></nav></section>
      <section className="business-hero">
        <div className="business-hero-copy">
          <p>International visitor security</p>
          <h1>Arrive prepared. Move with confidence.</h1>
          <p>We support international executives, delegations and high-profile visitors with discreet protection and secure transportation in Nigeria.</p>
          <Link href="/#request" className="primary-link">Plan a visit <ArrowRight size={17} /></Link>
        </div>
        <div className="business-hero-image"><Image src="/images/luxury cars.jpg" alt="International executive secure transportation" fill sizes="(max-width: 780px) 100vw, 52vw" priority /></div>
      </section>
      <section className="business-grid">
        <article className="business-card"><Plane size={28} /><h2>Airport pickup</h2><p>Meet-and-greet coordination, secure transfers and clearly managed arrival plans.</p></article>
        <article className="business-card"><ShieldCheck size={28} /><h2>Executive protection</h2><p>Professional close-protection support shaped around itinerary, profile and environment.</p></article>
        <article className="business-card"><Globe2 size={28} /><h2>Local coordination</h2><p>Practical local knowledge and direct communication throughout your engagement in Nigeria.</p></article>
        <article className="business-card"><ShieldCheck size={28} /><h2>Confidential delivery</h2><p>Discretion, dependable schedules and clear operational hand-offs from start to finish.</p></article>
      </section>
    </main>
  );
}
