import { Outlet } from "react-router-dom";
import NavbarStackedWordmark from "@/components/navbars/NavbarStackedWordmark";
import FooterSignaturePanel from "@/components/sections/footer/FooterSignaturePanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header">
        <NavbarStackedWordmark
          brandFirst="Lewis"
          brandLast="Hamilton"
          badge="44"
          badgeNote="Scuderia Ferrari since 2025"
          button={{
            text: "Store",
            href: "#footer"
          }}
          links={[
            {
              text: "Home",
              href: "#hero"
            },
            {
              text: "On track",
              href: "#product"
            },
            {
              text: "Off track",
              href: "#gallery"
            },
            {
              text: "Calendar",
              href: "#metrics"
            }
          ]}
          images={[
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/helmet-portrait-1600.webp",
              imageAlt: "Lewis Hamilton in his helmet"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/driver-portrait-1600.webp",
              imageAlt: "Lewis Hamilton portrait"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/race-car-front-1600.webp",
              imageAlt: "The SF-26 from the front"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/race-car-rear-1600.webp",
              imageAlt: "The SF-26 from behind"
            }
          ]}
          note="Business enquiries"
          socials={[
            {
              text: "Instagram",
              href: "https://instagram.com"
            },
            {
              text: "X",
              href: "https://x.com"
            },
            {
              text: "YouTube",
              href: "https://youtube.com"
            },
            {
              text: "TikTok",
              href: "https://tiktok.com"
            }
          ]}
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterSignaturePanel
          title="Still I"
          titleAccent="rise."
          imageSrc="https://storage.googleapis.com/webild/default/templates/racing-driver/race-suit-helmet-cutout-1600.webp"
          imageAlt="Lewis Hamilton in his race suit and helmet"
          pagesLabel="Pages"
          pages={[
            {
              text: "Home",
              href: "#hero"
            },
            {
              text: "On track",
              href: "#product"
            },
            {
              text: "Off track",
              href: "#gallery"
            },
            {
              text: "Calendar",
              href: "#metrics"
            }
          ]}
          highlight={{
            text: "Store",
            href: "#footer"
          }}
          followLabel="Follow on"
          socials={[
            {
              text: "Instagram",
              href: "https://instagram.com"
            },
            {
              text: "X",
              href: "https://x.com"
            },
            {
              text: "TikTok",
              href: "https://tiktok.com"
            },
            {
              text: "YouTube",
              href: "https://youtube.com"
            }
          ]}
          primaryButton={{
            text: "Business enquiries",
            href: "mailto:business@example.com"
          }}
          legal="© 2026 Lewis Hamilton. All rights reserved"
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
