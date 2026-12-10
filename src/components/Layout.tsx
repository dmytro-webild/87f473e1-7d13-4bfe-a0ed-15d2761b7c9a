import { Outlet } from "react-router-dom";
import NavbarStackedWordmark from "@/components/navbars/NavbarStackedWordmark";
import FooterSignaturePanel from "@/components/sections/footer/FooterSignaturePanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header">
        <NavbarStackedWordmark
          brandFirst="WASI"
          brandLast="CHEMISTRY"
          badge="WCS"
          badgeNote="Nairobi Chemistry Lab"
          button={{
            text: "Send a sample",
            href: "#footer"
          }}
          links={[
            {
              text: "Home",
              href: "#hero"
            },
            {
              text: "Our lab",
              href: "#product"
            },
            {
              text: "Research",
              href: "#gallery"
            },
            {
              text: "Testing intake",
              href: "#metrics"
            }
          ]}
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/female-medical-scientific-researcher-woman-doctor-looking-test-tube-solution_273609-13623.jpg",
              imageAlt: "A female medical or scientific researcher or woman doctor looking at a test tube of solution"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/laboratory-supplies-medical-work_23-2149744705.jpg",
              imageAlt: "Laboratory supplies for medical work"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/chemical-reaction-with-dry-ice-red-liquid-laboratory-jar_1308-189136.jpg",
              imageAlt: "Chemical Reaction with Dry Ice and Red Liquid in Laboratory Jar"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/race-car-rear-1600.webp",
              imageAlt: "fume hood acid digestion equipment in chemical lab"
            }
          ]}
          note="Send a sample to Nairobi lab"
          socials={[
            {
              text: "LinkedIn",
              href: "https://linkedin.com"
            },
            {
              text: "Instagram",
              href: "https://instagram.com"
            },
            {
              text: "WhatsApp",
              href: "https://whatsapp.com"
            }
          ]}
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterSignaturePanel
          title="TEST IT."
          titleAccent="TRUST IT."
          imageSrc="https://img.b2bpic.net/free-photo/chemistry-flasks-row-with-different-colored-dangerous-toxic-liquid-them_181624-2954.jpg"
          imageAlt="Chemistry flasks in a row with different colored dangerous toxic liquid in them"
          pagesLabel="Services"
          pages={[
            {
              text: "Laboratory testing",
              href: "#product"
            },
            {
              text: "Quality assurance",
              href: "#product"
            },
            {
              text: "Regulatory compliance",
              href: "#product"
            },
            {
              text: "Product development",
              href: "#product"
            },
            {
              text: "Export & import support",
              href: "#product"
            },
            {
              text: "Applied research",
              href: "#gallery"
            }
          ]}
          highlight={{
            text: "Send a sample",
            href: "#footer"
          }}
          followLabel="Follow on"
          socials={[
            {
              text: "LinkedIn",
              href: "https://linkedin.com"
            },
            {
              text: "Instagram",
              href: "https://instagram.com"
            },
            {
              text: "WhatsApp",
              href: "https://whatsapp.com"
            }
          ]}
          primaryButton={{
            text: "Send a sample",
            href: ""
          }}
          legal="© 2026 Wasi Chemistry Solutions. All rights reserved"
          legalLinks={[
            {
              text: "Privacy policy",
              href: "#"
            },
            {
              text: "Terms",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
