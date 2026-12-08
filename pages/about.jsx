import { LoadingCurtain, SectionSpacer } from "@/components/LayoutBoard";
import SiteNavigation from "@/components/SiteNavigation";
import PageFrame from "@/components/PageFrame";
import SiteFooter from "@/components/SiteFooter";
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
      <section id="editorial-content">
        <div className="desktop-layout text-block-desktop">
          <div className="text-inner-desktop">
            {
              "\n    CRIA team specializes in architectural rendering, CGI, and digital art. With over seven years of experience, we’ve worked with developers, architecture firms, and design studios across the U.S. and Europe, helping them bring their ideas to life efficiently and creatively. Whether you need support for residential or commercial projects, we’re ready to turn your ideas into clear, effective results that move your business forward. \n  "
            }
          </div>
        </div>
        <div className="mobile-layout text-block-mobile">
          <div className="text-inner-mobile">
            {
              "\n    CRIA team specializes in architectural rendering, CGI, and digital art. With over seven years of experience, we’ve worked with developers, architecture firms, and design studios across the U.S. and Europe, helping them bring their ideas to life efficiently and creatively. Whether you need support for residential or commercial projects, we’re ready to turn your ideas into clear, effective results that move your business forward. \n  "
            }
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing-2" />
      <section id="image-grid">
        <div
          className="desktop-layout"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "10px",
            padding: "10px",
          }}
        >
          <div
            style={{
              gridColumn: "span 12",
              height: "80vh",
              position: "relative",
            }}
          >
            <img
              src={"https://cdn.sanity.io/images/aiutoffh/content/533e086a742858f0d8a82fce784515630932d063-4000x2250.jpg?w=2560&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ height: "100%", width: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
        <div
          className="mobile-layout"
          style={{
            display: "none",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "10px",
            padding: "10px",
          }}
        >
          <div
            style={{
              gridColumn: "span 12",
              height: "50vh",
              position: "relative",
            }}
          >
            <img
              src={"https://cdn.sanity.io/images/aiutoffh/content/533e086a742858f0d8a82fce784515630932d063-4000x2250.jpg?w=1280&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ height: "100%", width: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing-3" />
      <section id="image-grid-2">
        <div className="desktop-layout gallery-desktop">
          <div className="gallery-item-desktop">
            <div className="gallery-image gallery-image-desktop">
              <img
                src={"https://cdn.sanity.io/images/aiutoffh/content/4887b8c658d14e1cf49c282e323c850a346dec91-4000x2250.jpg?w=1280&auto=format"}
                alt="Описание изображения"
                loading="lazy"
              />
            </div>
          </div>
          <div className="gallery-spacer"></div>
          <div className="right-text">
            <div className="text-content">
              {
                "\n      This website was fully designed and developed by CRIA. Just as we craft high-end 3D visualizations, we also create functional websites that can present your company in the best possible light.\nIf you like what you see, we can design and build a similar website for your studio, brand, or business — tailored to your style, audience, and goals.\n    "
              }
            </div>
          </div>
          <div className="gallery-spacer"></div>
        </div>
        <div className="mobile-layout gallery-mobile">
          <div className="gallery-item-mobile">
            <div className="gallery-image gallery-image-mobile">
              <img
                src={"https://cdn.sanity.io/images/aiutoffh/content/4887b8c658d14e1cf49c282e323c850a346dec91-4000x2250.jpg?w=1280&auto=format"}
                alt="Описание изображения"
                loading="lazy"
              />
            </div>
          </div>
          <div className="gallery-item-mobile gallery-item-mobile--spaced">
            <div className="text-mobile">
              {
                "\n      This website was fully designed and developed by CRIA. Just as we craft high-end 3D visualizations, we also create functional websites that can present your company in the best possible light.\nIf you like what you see, we can design and build a similar website for your studio, brand, or business — tailored to your style, audience, and goals.\n    "
              }
            </div>
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing-4" />
      <section id="editorial-content-2">
        <section className="contact-info-block">
          <div className="grid-layout">
            <div className="contact-heading">{"OUR CONTACTS"}</div>
            <div className="contact-info">
              <a href="mailto:hi@cria.team" className="contact-row">
                <div className="contact-label">{"EMAIL"}</div>
                <div className="contact-value">{"HI@CRIA.TEAM"}</div>
              </a>
              <a href="tel:+995574232867" className="contact-row">
                <div className="contact-label">{"PHONE"}</div>
                <div className="contact-value">{"+995 574 232 867"}</div>
              </a>
            </div>
          </div>
        </section>
      </section>
      <SectionSpacer id="section-spacing-5" />
      <SiteFooter />
    </PageFrame>
  );
}
