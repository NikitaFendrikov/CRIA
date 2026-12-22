import { LoadingCurtain, SectionSpacer } from "@/components/LayoutBoard";
import SiteNavigation from "@/components/SiteNavigation";
import PageFrame from "@/components/PageFrame";
import SiteFooter from "@/components/SiteFooter";
function AboutText() {
  return (
    <>
      <p style={{ margin: "0 0 1.4em" }}>CRIA team specializes in architectural rendering, CGI, and digital art. With over seven years of experience, we’ve worked with developers, architecture firms, and design studios across the U.S. and Europe, helping them bring their ideas to life efficiently and creatively. Whether you need support for residential or commercial projects, we’re ready to turn your ideas into clear, effective results that move your business forward.</p>
      <p style={{ margin: 0 }}>This website was fully designed and developed by CRIA. Just as we craft high-end 3D visualizations, we also create functional websites that can present your company in the best possible light. If you like what you see, we can design and build a similar website for your studio, brand, or business — tailored to your style, audience, and goals.</p>
    </>
  );
}

export default function AboutPage() {
  return (
    <PageFrame
      title="About"
      description={
        "With over six years of experience, we’ve worked with developers, architecture firms, and design studios, helping them bring their ideas to life. "
      }
      canonical="https://cria.team/about"
      stylesheet="about"
      shareImage="/media/share-about.jpg"
    >
      <LoadingCurtain />
      <SiteNavigation />
      <SectionSpacer id="section-spacing" />
      <section id="image-grid-2">
        <div className="desktop-layout gallery-desktop">
          <div className="gallery-item-desktop">
            <div className="gallery-image gallery-image-desktop">
              <img
                src={"https://cdn.sanity.io/images/aiutoffh/content/c76972c4df34071b0a5c4153f6d3ed1bea9d743b-4000x2252.jpg?w=1280&auto=format"}
                alt="Townhouse facades in Storskogen, Sweden"
                loading="lazy"
              />
            </div>
          </div>
          <div className="gallery-spacer"></div>
          <div className="right-text">
            <div className="text-content">
              <AboutText />
            </div>
          </div>
          <div className="gallery-spacer"></div>
        </div>
        <div className="mobile-layout gallery-mobile">
          <div className="gallery-item-mobile">
            <div className="gallery-image gallery-image-mobile">
              <img
                src={"https://cdn.sanity.io/images/aiutoffh/content/c76972c4df34071b0a5c4153f6d3ed1bea9d743b-4000x2252.jpg?w=1280&auto=format"}
                alt="Townhouse facades in Storskogen, Sweden"
                loading="lazy"
              />
            </div>
          </div>
          <div className="gallery-item-mobile gallery-item-mobile--spaced">
            <div className="text-mobile">
              <AboutText />
            </div>
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing-5" />
      <SiteFooter />
    </PageFrame>
  );
}
