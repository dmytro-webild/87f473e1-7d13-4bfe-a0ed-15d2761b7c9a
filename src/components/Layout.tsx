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
              imageSrc: "photo://chemist working with laboratory glassware and red liquid solution",
              imageAlt: "Chemist in lab"
            },
            {
              imageSrc: "photo://analytical chemistry laboratory instruments",
              imageAlt: "Analytical instruments"
            },
            {
              imageSrc: "photo://glass beaker with red chemical liquid",
              imageAlt: "Glass beaker sample"
            },
            {
              imageSrc: "photo://fume hood acid digestion equipment in chemical lab",
              imageAlt: "Fume hood testing"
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
          imageSrc="photo://3d glass laboratory flask with red liquid"
          imageAlt="3D glass laboratory flask holding red liquid"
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
