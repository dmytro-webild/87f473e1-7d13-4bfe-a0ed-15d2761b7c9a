import HeroPortraitHelmetZoom from "@/components/sections/hero/HeroPortraitHelmetZoom";
import MetricsTrackDraw from "@/components/sections/metrics/MetricsTrackDraw";
import ProductCarAeroScroll from "@/components/sections/product/ProductCarAeroScroll";
import GalleryScatterRun from "@/components/sections/gallery/GalleryScatterRun";
import SocialProofBrushMarquee from "@/components/sections/social-proof/SocialProofBrushMarquee";
import SocialFeedFan from "@/components/sections/social-proof/SocialFeedFan";
import LoaderHelmetFill from "@/components/loaders/LoaderHelmetFill";

export default function HomePage() {
  return (
    <>
      <LoaderHelmetFill
        brand="Lewis Hamilton"
        maskSrc="https://storage.googleapis.com/webild/default/templates/racing-driver/helmet-mask.png"
      />

      <div id="hero" data-webild-section="HeroPortraitHelmetZoom" data-webild-section-id="HeroPortraitHelmetZoom-1" data-section="hero">
        <HeroPortraitHelmetZoom
          title="Lewis Hamilton"
          maps={{
            diffuse: "https://storage.googleapis.com/webild/default/templates/racing-driver/person-diffuse.webp",
            depth: "https://storage.googleapis.com/webild/default/templates/racing-driver/person-depth.webp",
            alpha: "https://storage.googleapis.com/webild/default/templates/racing-driver/person-alpha.webp",
            normal: "https://storage.googleapis.com/webild/default/templates/racing-driver/person-normal.webp"
          }}
          helmetSrc="https://storage.googleapis.com/webild/default/templates/racing-driver/helmet.glb"
          noiseSrc="https://storage.googleapis.com/webild/default/templates/racing-driver/noise.webp"
          environmentSrc="https://storage.googleapis.com/webild/default/templates/racing-driver/studio-light.hdr"
          imageSrc="https://storage.googleapis.com/webild/default/templates/racing-driver/driver-portrait-1600.webp"
          imageAlt="Lewis Hamilton portrait"
          card={{
            label: "Next race",
            title: "Belgian GP",
            number: "44",
            lines: [
              "Scuderia Ferrari",
              "since 2025"
            ],
            mapSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/circuit-spa.webp",
            mapAlt: "Spa-Francorchamps circuit layout"
          }}
          rowTop={[
            "Still I rise"
          ]}
          rowBottom={[
            "Seven-time world champion",
            "Scuderia Ferrari HP"
          ]}
          caption="Message from Lewis"
        />
      </div>

      <div id="metrics" data-webild-section="MetricsTrackDraw" data-webild-section-id="MetricsTrackDraw-1" data-section="metrics">
        <MetricsTrackDraw
          label="Next race · Round 13"
          title="Spa"
          titleAccent="Francorchamps"
          counter={{
            label: "Distance",
            to: 7.004,
            decimals: 3,
            suffix: "km"
          }}
          items={[
            {
              label: "Turns",
              value: "19"
            },
            {
              label: "Race laps",
              value: "44"
            },
            {
              label: "Lap record",
              value: "1:46.286"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="ProductCarAeroScroll" data-webild-section-id="ProductCarAeroScroll-1" data-section="product" data-scene>
        <ProductCarAeroScroll
          title="SF-26"
          titleAccent="Forty-four"
          description="Ferrari's 2026 challenger. New rules, a new power unit, and a seven-time world champion in the cockpit."
          primaryButton={{
            text: "Where the air hits",
            href: "#aero"
          }}
          backWord="44"
          introLabel="The idea"
          introTitle="Built for a new"
          introTitleAccent="era"
          introDescription="For 2026 Formula 1 rewrote the rulebook: smaller, lighter cars, wings that move, and a power unit that is half electric. The SF-26 is Ferrari's answer."
          statsLabel="By the numbers"
          stats={[
            {
              value: 1000,
              suffix: "PS",
              label: "Power"
            },
            {
              value: 2.6,
              decimals: 1,
              suffix: "s",
              label: "0–100 km/h"
            },
            {
              value: 350,
              suffix: "km/h",
              label: "Top speed"
            },
            {
              value: 768,
              suffix: "kg",
              label: "Minimum weight"
            },
            {
              value: 50,
              suffix: "%",
              label: "Electric power"
            }
          ]}
          aeroLabel="Aerodynamics"
          aeroTitle="Where the air"
          aeroTitleAccent="hits"
          steps={[
            {
              title: "Stagnation",
              description: "At the front wing the air stops dead. The highest pressure on the whole car."
            },
            {
              title: "Over the halo",
              description: "The flow speeds up over the cockpit and the airbox, feeding the engine and the rear of the car."
            },
            {
              title: "The rear wing",
              description: "In 2026 the wings move: closed for grip in the corners, open on the straights to shed drag."
            }
          ]}
          legendLabel="In the tunnel"
          credit="SF-26 model by vecarz (Sketchfab), CC BY-NC-SA 4.0"
          media="model"
          modelSrc="https://storage.googleapis.com/webild/default/templates/racing-driver/sf26.glb"
          productImageSrc="https://storage.googleapis.com/webild/default/templates/racing-driver/race-car-front-1600.webp"
          productImageAlt="The SF-26 from the front"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryScatterRun" data-webild-section-id="GalleryScatterRun-1" data-section="gallery" data-scene data-gallery>
        <GalleryScatterRun
          items={[
            {
              title: "Paddock",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/paddock-walk-1600.webp",
              imageAlt: "Lewis Hamilton walking through the paddock"
            },
            {
              title: "Gala night",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/gala-tuxedo-1600.webp",
              imageAlt: "Lewis Hamilton in a tuxedo"
            },
            {
              title: "Pit wall",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/pit-wall-race-suit-1600.webp",
              imageAlt: "Lewis Hamilton on the pit wall in his Ferrari race suit"
            },
            {
              title: "Editorial",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/leather-coat-editorial-1600.webp",
              imageAlt: "Lewis Hamilton in a leather coat"
            },
            {
              title: "Maranello",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/team-garage-1600.webp",
              imageAlt: "Lewis Hamilton in the Ferrari garage"
            },
            {
              title: "Training",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/training-session-1600.webp",
              imageAlt: "Lewis Hamilton training"
            }
          ]}
          quote={[
            "Still I rise.",
            "Every season, every race,",
            "a little further."
          ]}
          quoteAccents={[
            "rise",
            "season",
            "further"
          ]}
          label="Off track"
          title="More from"
          titleAccent="Lewis"
          primaryButton={{
            text: "View off track",
            href: "#social"
          }}
        />
      </div>

      <div id="social-proof" data-webild-section="SocialProofBrushMarquee" data-webild-section-id="SocialProofBrushMarquee-1" data-section="social-proof">
        <SocialProofBrushMarquee
          brush="Collabs"
          title="Partners"
          titleAccent="&campaigns"
          description="Lewis works with partners who share his drive for performance, craft and change, on the track and far beyond it."
          items={[
            {
              name: "IWC",
              note: "Schaffhausen",
              style: "spaced"
            },
            {
              name: "Dior",
              style: "serif"
            },
            {
              name: "lululemon",
              style: "soft"
            },
            {
              name: "Monster",
              note: "Energy",
              style: "condensed"
            },
            {
              name: "Bell",
              style: "pill"
            },
            {
              name: "+44",
              style: "wide"
            },
            {
              name: "Almave",
              style: "serif-caps"
            },
            {
              name: "Mission",
              note: "44",
              style: "caps"
            }
          ]}
        />
      </div>

      <div id="social" data-webild-section="SocialFeedFan" data-webild-section-id="SocialFeedFan-1" data-section="social">
        <SocialFeedFan
          badge="44"
          title="What's up"
          titleAccent="on socials"
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/varsity-jacket-street-1600.webp",
              imageAlt: "Street style in a varsity jacket",
              href: "https://instagram.com"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/neon-night-portrait-1600.webp",
              imageAlt: "Night portrait under neon lights",
              href: "https://instagram.com"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/paddock-smile-1600.webp",
              imageAlt: "Smiling in the paddock",
              href: "https://instagram.com"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/cockpit-seat-1600.webp",
              imageAlt: "In the cockpit of the Ferrari",
              href: "https://instagram.com"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/bulldog-at-home-1600.webp",
              imageAlt: "At home with his bulldog",
              href: "https://instagram.com"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/podium-celebration-1600.webp",
              imageAlt: "Celebrating on the podium",
              href: "https://instagram.com"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/racing-driver/grid-walk-1600.webp",
              imageAlt: "Walking onto the grid",
              href: "https://instagram.com"
            }
          ]}
          description="Follow Lewis on social media"
          links={[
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
        />
      </div>
    </>
  );
}
