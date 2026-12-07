import LayoutBoard, {
  LoadingCurtain,
  SectionSpacer,
} from "@/components/LayoutBoard";
import ProjectCover from "@/components/ProjectCover";
import SiteNavigation from "@/components/SiteNavigation";
import PageFrame from "@/components/PageFrame";
import SiteFooter from "@/components/SiteFooter";
export default function FotoPage() {
  return (
    <PageFrame
      title="NESSØDEN, NORWAY"
      description={
        "This visualization project was commissioned by FOTOetcetera AS for a residential development in Nesodden, Norway. The task was to create complete 3D models of three new houses from scratch, including accompanying greenhouse structures, and integrate them "
      }
      canonical="https://cria.team/works/foto"
      stylesheet="foto"
      shareImage="/media/share-foto.png"
    >
      <SiteNavigation />
      <LoadingCurtain />
      <section id="project-hero" className="desktop-section">
        <LayoutBoard>
          <div className="layout-item cover-media item-html">
            <div className="item-content">
              <ProjectCover src="/media/portfolio/foto-01.jpg" />
            </div>
          </div>
          <div className="layout-item project-client item-text">
            <div className="item-content">{"FOTOETCETERA AS"}</div>
          </div>
          <div className="layout-item project-location item-text">
            <div className="item-content">{"NESSØDEN, NORWAY"}</div>
          </div>
        </LayoutBoard>
      </section>
      <section id="mobile-project-hero" className="mobile-section">
        <LayoutBoard>
          <div className="layout-item cover-media item-html">
            <div className="item-content">
              <ProjectCover mobile src="/media/portfolio/foto-02.jpg" />
            </div>
          </div>
          <div className="layout-item project-client item-text">
            <div className="item-content">{"FOTOETCETERA"}</div>
          </div>
          <div className="layout-item project-location item-text">
            <div className="item-content">{"NESSØDEN, NORWAY"}</div>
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
              "\n    This visualization project was commissioned by FOTOetcetera AS for a residential development in Nesodden, Norway. The task was to create complete 3D models of three new houses from scratch, including accompanying greenhouse structures, and integrate them seamlessly into the natural environment of the site.\n\n  "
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
              "\n    This visualization project was commissioned by FOTOetcetera AS for a residential development in Nesodden, Norway. The task was to create complete 3D models of three new houses from scratch, including accompanying greenhouse structures, and integrate them seamlessly into the natural environment of the site.\n  "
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
              gridColumn: "span 12",
              height: "80vh",
              position: "relative",
            }}
          >
            <img
              src={"/media/portfolio/foto-03.jpg"}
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
              src={"/media/portfolio/foto-04.jpg"}
              alt="Описание изображения"
              loading="lazy"
              style={{ height: "100%", width: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>
      <section id="section-spacing-2" className="desktop-section">
        <LayoutBoard></LayoutBoard>
      </section>
      <section id="image-grid-2">
        <div className="desktop-layout gallery-desktop">
          <div className="gallery-item-desktop">
            <div className="gallery-image gallery-image-desktop">
              <img
                src={"/media/portfolio/foto-05.jpg"}
                alt="Описание изображения"
                loading="lazy"
              />
            </div>
          </div>
          <div className="gallery-spacer"></div>
          <div className="right-text">
            <div className="text-content">
              {
                "\n      We worked from drone photography, which provided accurate terrain data and the unique character of the location. Based on this material, we reconstructed the surroundings digitally and positioned the three houses with precision. Each design was carefully adapted to the sloping forested landscape, ensuring architectural coherence while maintaining distinct typologies — from minimalist cubic forms to Scandinavian-inspired timber elements and a terraced rooftop dwelling.\n    "
              }
            </div>
          </div>
          <div className="gallery-spacer"></div>
        </div>
        <div className="mobile-layout gallery-mobile">
          <div className="gallery-item-mobile">
            <div className="gallery-image gallery-image-mobile">
              <img
                src={"/media/portfolio/foto-05.jpg"}
                alt="Описание изображения"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing-3" />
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
              "\n    In addition to the exterior views, we highlighted the key selling point of the project — the unobstructed panoramic views of the Oslofjord — by producing interior perspectives from terraces and living rooms.\n    The final images were achieved through advanced 3D modeling, photomontage, and post-production techniques, resulting in realistic, atmospheric visualizations that communicate both the architectural qualities of the homes and the seasonal charm of a Norwegian summer.\n  "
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
              "\n    In addition to the exterior views, we highlighted the key selling point of the project — the unobstructed panoramic views of the Oslofjord — by producing interior perspectives from terraces and living rooms.\n    The final images were achieved through advanced 3D modeling, photomontage, and post-production techniques, resulting in realistic, atmospheric visualizations that communicate both the architectural qualities of the homes and the seasonal charm of a Norwegian summer.\n  "
            }
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing-4" />
      <section id="image-grid-3">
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
            <div style={{ height: "100%" }}>
              <img
                src={"/media/portfolio/foto-06.png"}
                alt="Описание изображения"
                loading="lazy"
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
          <div
            style={{
              gridColumn: "span 6",
              height: "60vh",
              position: "relative",
            }}
          >
            <img
              src={"/media/portfolio/foto-07.jpg"}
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
              height: "30vh",
              position: "relative",
            }}
          >
            <img
              src={"/media/portfolio/foto-08.png"}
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
              src={"/media/portfolio/foto-09.jpg"}
              alt="Описание изображения"
              loading="lazy"
              style={{ height: "100%", width: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing-5" />
      <SiteFooter />
    </PageFrame>
  );
}
