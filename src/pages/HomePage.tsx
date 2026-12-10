import HeroPortraitHelmetZoom from "@/components/sections/hero/HeroPortraitHelmetZoom";
import MetricsTrackDraw from "@/components/sections/metrics/MetricsTrackDraw";
import ProductCarAeroScroll from "@/components/sections/product/ProductCarAeroScroll";
import GalleryScatterRun from "@/components/sections/gallery/GalleryScatterRun";
import SocialProofBrushMarquee from "@/components/sections/social-proof/SocialProofBrushMarquee";
import SocialFeedFan from "@/components/sections/social-proof/SocialFeedFan";
import LoaderHelmetFill from "@/components/loaders/LoaderHelmetFill";

const FLASK_MASK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 120'%3E%3Cpath d='M 38 4 H 62 V 46 A 34 34 0 1 1 38 46 Z' fill='black'/%3E%3C/svg%3E";

export default function HomePage() {
  return (
    <>
      <LoaderHelmetFill
        brand="WASI CHEMISTRY SOLUTIONS"
        maskSrc={FLASK_MASK}
      />

      <div id="hero" data-webild-section="HeroPortraitHelmetZoom" data-webild-section-id="HeroPortraitHelmetZoom-1" data-section="hero">
        <HeroPortraitHelmetZoom
          title="WASI CHEMISTRY"
          imageSrc="https://img.b2bpic.net/free-photo/horizontal-science-banner-with-glass-containers_23-2149495022.jpg"
          imageAlt="Horizontal science banner with glass containers"
          card={{
            label: "NOW TESTING",
            title: "SAMPLE INTAKE OPEN",
            number: "WCS",
            lines: [
              "NAIROBI LAB",
              "KENYA"
            ],
            mapSrc: "https://img.b2bpic.net/free-photo/vertical-closeup-dropper-with-blue-liquid-erlenmeyer-flask-yellow-liquid-blue-surface_181624-41719.jpg",
            mapAlt: "Vertical closeup of dropper with blue liquid over Erlenmeyer flask yellow liquid on blue surface"
          }}
          rowTop={[
            "Test it. Trust it."
          ]}
          rowBottom={[
            "Nairobi Chemistry Lab",
            "Quality & Compliance"
          ]}
          caption="Wasi Chemistry Solutions"
        />
      </div>

      <div id="metrics" data-webild-section="MetricsTrackDraw" data-webild-section-id="MetricsTrackDraw-1" data-section="metrics">
        <MetricsTrackDraw
          label="NOW TESTING · SAMPLE INTAKE OPEN"
          title="NAIROBI"
          titleAccent="LAB"
          counter={{
            label: "Turnaround",
            to: 24,
            decimals: 0,
            suffix: "h"
          }}
          items={[
            {
              label: "Services",
              value: "6"
            },
            {
              label: "Sectors",
              value: "6"
            },
            {
              label: "Accuracy",
              value: "99.9%"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="ProductCarAeroScroll" data-webild-section-id="ProductCarAeroScroll-1" data-section="product" data-scene>
        <ProductCarAeroScroll
          title="WCS-26"
          titleAccent="THE SAMPLE"
          description="Every product has a question. Is it safe? Does it match its label? Will it last on the shelf? We find the answer in the lab."
          primaryButton={{
            text: "How we test",
            href: "#aero"
          }}
          backWord="WCS"
          introLabel="In the lab"
          introTitle="Precision quality and"
          introTitleAccent="compliance"
          introDescription="Every batch, formulation, and raw material undergoes rigorous analytical testing in our Nairobi facility to guarantee chemical purity and regulatory safety."
          statsLabel="By the numbers"
          stats={[
            {
              value: 6,
              suffix: "",
              label: "Services"
            },
            {
              value: 6,
              suffix: "",
              label: "Sectors"
            },
            {
              value: 100,
              suffix: "%",
              label: "Quality focus"
            },
            {
              value: 24,
              suffix: "h",
              label: "Intake response"
            }
          ]}
          aeroLabel="Analytical process"
          aeroTitle="Where the test"
          aeroTitleAccent="hits"
          steps={[
            {
              title: "Sample intake",
              description: "Logged under strict chain of custody and prepared for targeted analytical methods."
            },
            {
              title: "In-lab testing",
              description: "High-precision wet chemistry, ICP-OES, and titrations measure purity and compounds."
            },
            {
              title: "Certificate of analysis",
              description: "Comprehensive reporting prepared for compliance and KEBS certification readiness."
            }
          ]}
          legendLabel="In the lab"
          speedLabel="services"
          downforceLabel="sectors"
          maxSpeed={6}
          maxDownforce={6}
          credit=""
          media="model"
          modelSrc="beaker"
          productImageSrc="https://storage.googleapis.com/webild/default/templates/racing-driver/driver-portrait-1600.webp"
          productImageAlt="glass beaker with red chemical liquid"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryScatterRun" data-webild-section-id="GalleryScatterRun-1" data-section="gallery" data-scene data-gallery>
        <GalleryScatterRun
          items={[
            {
              title: "Weighing and moisture",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-world-science-day-arrangement_23-2149132654.jpg",
              imageAlt: "Still life world science day arrangement"
            },
            {
              title: "pH and conductivity",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/driver-portrait-1600.webp?_wi=2",
              imageAlt: "pH meter and conductivity probe testing liquid solution"
            },
            {
              title: "Titration",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/driver-portrait-1600.webp?_wi=3",
              imageAlt: "chemist performing burette titration experiment in lab"
            },
            {
              title: "Acid digestion",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/driver-portrait-1600.webp?_wi=4",
              imageAlt: "fume hood acid digestion of chemical samples"
            },
            {
              title: "Heavy metals by ICP-OES",
              imageSrc: "photo://ICP-OES spectrometer instrument in chemical laboratory",
              imageAlt: "Heavy metals analysis by ICP-OES"
            },
            {
              title: "Stability at 40 C and 75% RH",
              imageSrc: "photo://stability chamber temperature humidity testing sample bottles",
              imageAlt: "Stability chamber testing"
            }
          ]}
          quote={[
            "Test it. Trust it.",
            "Every sample, every batch,",
            "a clear answer."
          ]}
          quoteAccents={[
            "Trust",
            "sample",
            "answer"
          ]}
          label="THE BENCH"
          title="More from"
          titleAccent="Wasi"
          description="Our applied research focuses on practical chemistry innovations: nitrogen fertiliser from blood, heavy metals screening in turmeric, EDTA chelates formulation, and adjuvants for flower farms in Naivasha."
          primaryButton={{
            text: "Our research",
            href: "#social"
          }}
        />
      </div>

      <div id="social-proof" data-webild-section="SocialProofBrushMarquee" data-webild-section-id="SocialProofBrushMarquee-1" data-section="social-proof">
        <SocialProofBrushMarquee
          brush="Sectors"
          title="SECTORS WE"
          titleAccent="SERVE"
          description="Providing high-precision chemistry testing, quality assurance, and compliance services across key industries in East Africa."
          items={[
            {
              name: "Agriculture",
              style: "spaced"
            },
            {
              name: "Food and spices",
              style: "soft"
            },
            {
              name: "Manufacturing",
              style: "condensed"
            },
            {
              name: "Water",
              style: "pill"
            },
            {
              name: "Oil and gas",
              style: "wide"
            },
            {
              name: "Public sector",
              style: "caps"
            }
          ]}
        />
      </div>

      <div id="social" data-webild-section="SocialFeedFan" data-webild-section-id="SocialFeedFan-1" data-section="social">
        <SocialFeedFan
          badge="WCS"
          title="Follow Wasi"
          titleAccent="Chemistry"
          items={[
            {
              imageSrc: "photo://chemist working in modern chemistry laboratory with glass flask",
              imageAlt: "Chemist working with liquid sample",
              href: "https://linkedin.com"
            },
            {
              imageSrc: "photo://laboratory analytical testing instruments and sample bottles",
              imageAlt: "Laboratory analytical testing instruments",
              href: "https://linkedin.com"
            },
            {
              imageSrc: "photo://chemist performing titration experiment in laboratory",
              imageAlt: "Titration analysis",
              href: "https://instagram.com"
            },
            {
              imageSrc: "photo://laboratory glassware with vibrant red liquid solutions",
              imageAlt: "Laboratory glassware with red liquid",
              href: "https://instagram.com"
            },
            {
              imageSrc: "photo://fume hood chemical digestion of samples",
              imageAlt: "Fume hood acid digestion",
              href: "https://linkedin.com"
            },
            {
              imageSrc: "photo://ICP-OES spectrometer instrument in chemical testing lab",
              imageAlt: "Heavy metals testing instrument",
              href: "https://whatsapp.com"
            },
            {
              imageSrc: "photo://chemist inspecting sample bottle in laboratory",
              imageAlt: "Chemist inspecting sample bottle",
              href: "https://whatsapp.com"
            }
          ]}
          description="Follow Wasi Chemistry on social media and messaging"
          links={[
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
      </div>
    </>
  );
}