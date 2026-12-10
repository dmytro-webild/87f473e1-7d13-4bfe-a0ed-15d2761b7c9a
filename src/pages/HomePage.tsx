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
          imageSrc="https://img.b2bpic.net/free-photo/horizontal-science-banner-with-glass-containers_23-2149495024.jpg"
          imageAlt="Horizontal science banner with glass containers"
          card={{
            label: "NOW TESTING",
            title: "SAMPLE INTAKE OPEN",
            number: "WCS",
            lines: [
              "NAIROBI LAB",
              "KENYA"
            ],
            mapSrc: FLASK_MASK,
            mapAlt: "Conical flask silhouette"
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
              label: "Quality focus",
              value: "100%"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="ProductCarAeroScroll" data-webild-section-id="ProductCarAeroScroll-1" data-section="product">
        <ProductCarAeroScroll
          title="WCS-26"
          titleAccent="THE SAMPLE"
          description="Every product has a question. Is it safe? Does it match its label? Will it last on the shelf? We find the answer in the lab."
          primaryButton={{
            text: "How we test",
            href: "#gallery"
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
          productImageSrc="https://img.b2bpic.net/free-photo/chemical-reaction-with-dry-ice-red-liquid-laboratory-jar_1308-189136.jpg"
          productImageAlt="3D glass beaker with red chemical liquid"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryScatterRun" data-webild-section-id="GalleryScatterRun-1" data-section="gallery" data-scene data-gallery>
        <GalleryScatterRun
          items={[
            {
              title: "Weighing and moisture",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-world-science-day-chemistry-arrangement_23-2149132697.jpg?_wi=3",
              imageAlt: "Still life world science day chemistry arrangement"
            },
            {
              title: "pH and conductivity",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-world-science-day-arrangement_23-2149132652.jpg?_wi=2",
              imageAlt: "Still life world science day arrangement"
            },
            {
              title: "Titration",
              imageSrc: "https://img.b2bpic.net/free-photo/blue-liquid-laboratory-glassware-arrangement_23-2149481690.jpg?_wi=2",
              imageAlt: "Blue liquid in laboratory glassware arrangement"
            },
            {
              title: "Acid digestion",
              imageSrc: "https://img.b2bpic.net/free-photo/view-laboratory-test-tube-samples_23-2151053781.jpg?_wi=2",
              imageAlt: "View of laboratory test tube samples"
            },
            {
              title: "Heavy metals by ICP-OES",
              imageSrc: "https://img.b2bpic.net/free-photo/table-with-solutions-microscope-white_140725-94164.jpg?_wi=2",
              imageAlt: "table with solutions and microscope on white"
            },
            {
              title: "Stability at 40 C and 75% RH",
              imageSrc: "https://img.b2bpic.net/free-photo/world-science-day-arrangement-with-microscope-copy-space_23-2149112682.jpg?_wi=2",
              imageAlt: "World science day arrangement with microscope and copy space"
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
              imageSrc: "https://img.b2bpic.net/free-photo/equipment-researchers_23-2148824216.jpg",
              imageAlt: "Equipment for researchers",
              href: "https://linkedin.com"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/world-science-day-research-composition_23-2149112641.jpg?_wi=4",
              imageAlt: "World science day research composition",
              href: "https://linkedin.com"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/microbiologist-biotechnology-researchers-working-vaccine-development-late-night-chemistry-equipped-laboratory_482257-530.jpg",
              imageAlt: "Microbiologist biotechnology researchers working for vaccine development late at night in chemistry equipped laboratory",
              href: "https://instagram.com"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/research-innovation-items-world-science-day-celebration_23-2151812421.jpg?_wi=3",
              imageAlt: "Research and innovation items for world science day celebration",
              href: "https://instagram.com"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/laboratory-test-tubes-medical-glassware-filtered-image-proce_1232-3501.jpg",
              imageAlt: "laboratory test tubes,medical glassware . ( Filtered image proce",
              href: "https://linkedin.com"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/laboratory-supplies-medical-work_23-2149744714.jpg",
              imageAlt: "Laboratory supplies for medical work",
              href: "https://whatsapp.com"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/medical-physician-looking-phone-with-green-screen-hospital-cabinet-nurse-getting-out-elevator-healthcare-specialist-hospital-cabinet-using-smartphone-with-mockup_482257-3091.jpg",
              imageAlt: "Medical physician looking at phone with green screen in hospital cabinet and nurse getting out of elevator. Healthcare s",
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