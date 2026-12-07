import LayoutBoard, {
  LoadingCurtain,
  SectionSpacer,
} from "@/components/LayoutBoard";
import ProjectCover from "@/components/ProjectCover";
import SiteNavigation from "@/components/SiteNavigation";
import PageFrame from "@/components/PageFrame";
import SiteFooter from "@/components/SiteFooter";
export default function KallesoArkitekterPage() {
  return (
    <PageFrame
      title="HELSINGØR, DENMARK"
      description={
        "This art museum, designed by KALLESØ ARKITEKTER, embodies minimalism, simplicity, and a deep connection with nature. "
      }
      canonical="https://cria.team/works/kalleso-arkitekter"
      stylesheet="kalleso-arkitekter"
      shareImage="/media/share-kalleso-arkitekter.jpg"
    >
      <SiteNavigation />
      <LoadingCurtain />
      <section id="project-hero" className="desktop-section">
        <LayoutBoard>
          <div className="layout-item cover-media item-html">
            <div className="item-content">
              <ProjectCover src="/media/portfolio/kalleso-arkitekter-01.jpg" />
            </div>
          </div>
          <div className="layout-item project-client item-text">
            <div className="item-content">{"KALLESØ ARKITEKTER"}</div>
          </div>
          <div className="layout-item project-location item-text">
            <div className="item-content">{"HELSINGØR, DENMARK"}</div>
          </div>
        </LayoutBoard>
      </section>
      <section id="mobile-project-hero" className="mobile-section">
        <LayoutBoard>
          <div className="layout-item cover-media item-html">
            <div className="item-content">
              <ProjectCover
                mobile
                src="/media/portfolio/kalleso-arkitekter-02.jpg"
              />
            </div>
          </div>
          <div className="layout-item project-client item-text">
            <div className="item-content">{"KALLESØ ARKITEKTER"}</div>
          </div>
          <div className="layout-item project-location item-text">
            <div className="item-content">{"HELSINGØR, DENMARK"}</div>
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
              "\n    This art museum, designed by KALLESØ ARKITEKTER, embodies minimalism, simplicity, and a deep connection with nature. Spacious galleries with panoramic glazing blur the boundaries between the interior and the surrounding landscape, creating an atmosphere of harmony and contemplation.\n  "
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
              "\n    This art museum, designed by KALLESØ ARKITEKTER, embodies minimalism, simplicity, and a deep connection with nature. Spacious galleries with panoramic glazing blur the boundaries between the interior and the surrounding landscape, creating an atmosphere of harmony and contemplation.\n  "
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
              src={"/media/portfolio/kalleso-arkitekter-03.jpg"}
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
            <div style={{ height: "60%" }}>
              <img
                src={"/media/portfolio/kalleso-arkitekter-04.jpg"}
                alt="Описание изображения"
                loading="lazy"
                style={{ width: "100%", objectFit: "cover" }}
              />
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
              src={"/media/portfolio/kalleso-arkitekter-05.jpg"}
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
              src={"/media/portfolio/kalleso-arkitekter-06.jpg"}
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
              "\n    The sleek architectural form emphasizes the purity of lines and proportions, while the use of glass and white surfaces enhances the sense of lightness and airiness. Situated amidst the picturesque Danish landscape, the museum offers visitors a unique experience of interacting with art in the context of the natural environment.\n  "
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
              "\n    The sleek architectural form emphasizes the purity of lines and proportions, while the use of glass and white surfaces enhances the sense of lightness and airiness. Situated amidst the picturesque Danish landscape, the museum offers visitors a unique experience of interacting with art in the context of the natural environment.\n  "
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
              src={"/media/portfolio/about-01.jpg"}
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
              src={"/media/portfolio/about-02.jpg"}
              alt="Описание изображения"
              loading="lazy"
              style={{ height: "100%", width: "100%", objectFit: "cover" }}
            />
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
            <div style={{ height: "60%" }}>
              <img
                src={"/media/portfolio/kalleso-arkitekter-07.jpg"}
                alt="Описание изображения"
                loading="lazy"
                style={{ width: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
          <div style={{ gridColumn: "span 1" }}></div>
          <div
            style={{
              gridColumn: "span 6",
              height: "60vh",
              position: "relative",
            }}
          >
            <img
              src={"/media/portfolio/kalleso-arkitekter-08.jpg"}
              alt="Описание изображения"
              loading="lazy"
              style={{ height: "100%", width: "100%", objectFit: "cover" }}
            />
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
              src={"/media/portfolio/kalleso-arkitekter-09.jpg"}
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
              src={"/media/portfolio/kalleso-arkitekter-10.jpg"}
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
