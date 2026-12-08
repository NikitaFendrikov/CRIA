import LayoutBoard, {
  LoadingCurtain,
  SectionSpacer,
} from "@/components/LayoutBoard";
import ProjectCover from "@/components/ProjectCover";
import SiteNavigation from "@/components/SiteNavigation";
import PageFrame from "@/components/PageFrame";
import SiteFooter from "@/components/SiteFooter";
export default function RevePartnersPage() {
  return (
    <PageFrame
      title="LOS-ANGELES, CA"
      description={
        "Our visuals capture the home’s sleek architectural lines, expansive floor-to-ceiling windows, and the breathtaking city views from its rooftop terrace."
      }
      canonical="https://cria.team/works/reve-partners"
      stylesheet="reve-partners"
      navigationBoundary="editorial-content"
      shareImage="/media/share-reve-partners.jpg"
    >
      <LoadingCurtain />
      <SiteNavigation />
      <section id="project-hero" className="desktop-section">
        <LayoutBoard>
          <div className="layout-item cover-media item-html">
            <div className="item-content">
              <ProjectCover src="https://cdn.sanity.io/images/aiutoffh/content/cacfd9a1af95d0ec5b8276a62d7611e501eaa811-4000x2250.jpg?w=2560&auto=format" />
            </div>
          </div>
          <div className="layout-item cover-shade item-shape">
            <div className="item-content"> </div>
          </div>
          <div className="layout-item project-client item-text">
            <div className="item-content">{"REVE PARTNERS"}</div>
          </div>
          <div className="layout-item project-location item-text">
            <div className="item-content">{"LOS-ANGELES, CA"}</div>
          </div>
        </LayoutBoard>
      </section>
      <section id="mobile-project-hero" className="mobile-section">
        <LayoutBoard>
          <div className="layout-item cover-media item-html">
            <div className="item-content">
              <ProjectCover mobile src="https://cdn.sanity.io/images/aiutoffh/content/cacfd9a1af95d0ec5b8276a62d7611e501eaa811-4000x2250.jpg?w=1280&auto=format" />
            </div>
          </div>
          <div className="layout-item cover-shade item-shape">
            <div className="item-content"> </div>
          </div>
          <div className="layout-item project-client item-text">
            <div className="item-content">{"REVE PARTNERS"}</div>
          </div>
          <div className="layout-item project-location item-text">
            <div className="item-content">{"LOS-ANGELES, CA"}</div>
          </div>
        </LayoutBoard>
      </section>
      <section id="editorial-content">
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
              gridColumn: "span 4",
              paddingTop: "15px",
              paddingBottom: "15px",
              fontSize: "16px",
              lineHeight: "1.3",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {
              "\n    For this project, CRIA created high-end 3D renderings that bring to life a modern residence in Mar Vista, CA. Our visuals capture the home’s sleek architectural lines, expansive floor-to-ceiling windows, and the breathtaking city views from its rooftop terrace.\n\n  "
            }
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
              paddingTop: "10px",
              paddingBottom: "10px",
              fontSize: "16px",
              lineHeight: "1.3",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {
              "\n     For this project, CRIA created high-end 3D renderings that bring to life a modern residence in Mar Vista, CA. Our visuals capture the home’s sleek architectural lines, expansive floor-to-ceiling windows, and the breathtaking city views from its rooftop terrace.\n\n  "
            }
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing" />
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
              gridColumn: "span 6",
              height: "60vh",
              position: "relative",
            }}
          >
            <img
              className="fade-image loaded"
              src={"https://cdn.sanity.io/images/aiutoffh/content/227351c8b72c60e59cc91c14e564934ca14fa452-4000x2250.jpg?w=1440&amp;auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ height: "100%", width: "100%", objectFit: "cover" }}
            />
          </div>
          <div style={{ gridColumn: "span 1" }}></div>
          <div
            style={{
              gridColumn: "span 4",
              height: "60vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div>
              <div style={{ height: "60%" }}>
                <img
                  className="fade-image loaded"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/573e200d9826486c1bc0da00eae0174aa36f8ccf-4000x2250.jpg?w=960&amp;auto=format"}
                  alt="Описание изображения"
                  loading="lazy"
                  style={{ width: "100%", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
          <div style={{ gridColumn: "span 1" }}></div>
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
              height: "30vh",
              position: "relative",
            }}
          >
            <img
              className="fade-image"
              src={"https://cdn.sanity.io/images/aiutoffh/content/227351c8b72c60e59cc91c14e564934ca14fa452-4000x2250.jpg?w=1280&amp;auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ height: "100%", width: "100%", objectFit: "cover" }}
            />
          </div>
          <div
            style={{
              gridColumn: "span 12",
              height: "30vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: "25px",
            }}
          >
            <img
              className="fade-image"
              src={"https://cdn.sanity.io/images/aiutoffh/content/573e200d9826486c1bc0da00eae0174aa36f8ccf-4000x2250.jpg?w=1280&amp;auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ height: "100%", width: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing-2" />
      <section id="editorial-content-2">
        <div
          className="desktop-layout"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "10px",
            padding: "10px",
          }}
        >
          <div style={{ gridColumn: "span 1" }}></div>
          <div
            style={{
              gridColumn: "span 4",
              paddingTop: "15px",
              paddingBottom: "15px",
              fontSize: "16px",
              lineHeight: "1.3",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {
              "\n    Through carefully crafted lighting, textures, and composition, we highlighted the open, airy atmosphere and refined details — from the gourmet kitchen flowing into the living space to the serene bedrooms and spa-like bathrooms. The renderings convey the essence of contemporary design combined with panoramic urban vistas, offering a vivid and immersive preview of this exceptional residence.\n  "
            }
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
              paddingTop: "10px",
              paddingBottom: "10px",
              fontSize: "16px",
              lineHeight: "1.3",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {
              "\n    Through carefully crafted lighting, textures, and composition, we highlighted the open, airy atmosphere and refined details — from the gourmet kitchen flowing into the living space to the serene bedrooms and spa-like bathrooms. The renderings convey the essence of contemporary design combined with panoramic urban vistas, offering a vivid and immersive preview of this exceptional residence.\n  "
            }
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing-3" />
      <section id="image-grid-2">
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
              className="fade-image"
              src={"https://cdn.sanity.io/images/aiutoffh/content/276f1301e9c606ff7b36c65d424308b2733772b0-4000x2250.jpg?w=2560&auto=format"}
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
              className="fade-image"
              src={"https://cdn.sanity.io/images/aiutoffh/content/276f1301e9c606ff7b36c65d424308b2733772b0-4000x2250.jpg?w=1280&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ height: "100%", width: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing-4" />
      <SiteFooter />
    </PageFrame>
  );
}
