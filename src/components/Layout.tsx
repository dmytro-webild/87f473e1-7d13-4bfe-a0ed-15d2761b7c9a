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
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-laboratory-samples-arrangement_23-2151134958.jpg",
              imageAlt: "Top view laboratory samples arrangement"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/laboratory-supplies-medical-work_23-2149744720.jpg",
              imageAlt: "Laboratory supplies for medical work"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/laboratory-glassware-with-red-substance-arrangement_23-2149731499.jpg",
              imageAlt: "Laboratory glassware with red substance arrangement"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-shot-test-tube-with-yellow-liquid-inside-beaker-white-surface_181624-39531.jpg",
              imageAlt: "Closeup shot of a test tube with yellow liquid inside a beaker on a white surface"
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
      <footer id="footer" data-webild-section="Footer" data-section="footer">
        <FooterSignaturePanel
          title="TEST IT."
          titleAccent="TRUST IT."
          imageSrc="https://img.b2bpic.net/free-photo/front-view-female-doctor-white-medical-suit-working-writing-white-space_140725-84174.jpg"
          imageAlt="Front view female doctor in white medical suit working and writing on white space"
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
            href: "#hero"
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
            href: "#hero"
          }}
          legal="© 2026 Wasi Chemistry Solutions. All rights reserved"
          legalLinks={[
            {
              text: "Privacy policy",
              href: "#hero"
            },
            {
              text: "Terms",
              href: "#hero"
            }
          ]}
        />
      </footer>
    </div>
  );
}
