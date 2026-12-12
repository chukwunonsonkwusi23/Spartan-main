import "./globals.css";
import Footer from "./components/Footer";
import Header from "./components/Header";

export const metadata = {
  title: "300 Spartans | Elite Security, CPO & VIP Protection in Nigeria",
  description: "Premium bouncer, event security, executive protection, CPO, secure mobility and luxury transport services in Lagos and across Nigeria.",
  keywords: [
    "professional bouncers in Lagos",
    "bodyguard services in Nigeria",
    "CPO security services Lagos",
    "event security companies in Lagos",
    "executive protection Nigeria",
    "airport pickup with security Nigeria"
  ],
  openGraph: {
    title: "300 Spartans | Elite Security in Nigeria",
    description: "Executive protection, event security, secure mobility and premium transport.",
    locale: "en_NG",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
