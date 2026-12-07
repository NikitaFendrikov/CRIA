import LayoutBoard, {
  LoadingCurtain,
  SectionSpacer,
} from "@/components/LayoutBoard";
import ProjectCover from "@/components/ProjectCover";
import SiteNavigation from "@/components/SiteNavigation";
import PageFrame from "@/components/PageFrame";
import SiteFooter from "@/components/SiteFooter";
export default function DndaAsPage() {
  return (
    <PageFrame
      title="DRØBAK, NORWAY"
      description={
        "In this project, a 3D-rendered house was seamlessly integrated into a real drone photograph, allowing the client to clearly visualize how the future building would sit within the existing environment. "
      }
      canonical="https://cria.team/works/dnda-as"
      stylesheet="dnda-as"
      shareImage="/media/share-dnda-as.jpg"
    >
      <LoadingCurtain />
      <SiteNavigation />
      <section id="project-hero" className="desktop-section">
        <LayoutBoard>
          <div className="layout-item cover-media item-html">
            <div className="item-content">
              <ProjectCover src="/media/portfolio/works-03.jpg" />
            </div>
          </div>
          <div className="layout-item project-client item-text">
            <div className="item-content">{"HILDRING"}</div>
          </div>
          <div className="layout-item project-location item-text">
            <div className="item-content">{"DRØBAK, NORWAY"}</div>
          </div>
        </LayoutBoard>
      </section>
      <section id="mobile-project-hero" className="mobile-section">
        <LayoutBoard>
          <div className="layout-item cover-media item-html">
            <div className="item-content">
              <ProjectCover mobile src="/media/portfolio/home-04.jpg" />
            </div>
          </div>
          <div className="layout-item project-client item-text">
            <div className="item-content">{"HILDRING"}</div>
          </div>
          <div className="layout-item project-location item-text">
            <div className="item-content">{"DRØBAK, NORWAY"}</div>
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
              "\n    One of the strongest skills of our studio is realistic bird’s-eye view compositing. In this project, a 3D-rendered house was seamlessly integrated into a real drone photograph, allowing the client to clearly visualize how the future building would sit within the existing environment. For Norwegian clients, this level of precision is essential — they need to see not just the design of the house, but how it interacts with the terrain, surrounding architecture, and even how shadows fall at a specific time of day.\n  "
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
              "\n    One of the strongest skills of our studio is realistic bird’s-eye view compositing. In this project, a 3D-rendered house was seamlessly integrated into a real drone photograph, allowing the client to clearly visualize how the future building would sit within the existing environment. For Norwegian clients, this level of precision is essential — they need to see not just the design of the house, but how it interacts with the terrain, surrounding architecture, and even how shadows fall at a specific time of day.\n  "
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
              className="fade-image"
              src={"/media/portfolio/dnda-as-01.jpg"}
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
              src={"/media/portfolio/dnda-as-02.jpg"}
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
              "\n    Such detailed visualizations are not just for design clarity — they also play an important role in the building permit process. In Norway, local municipalities require accurate documentation demonstrating how a new structure will fit into the landscape. Our visualizations support these applications by providing compelling, site-specific imagery that communicates architectural intent better than technical drawings alone.\n  "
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
              "\n    Such detailed visualizations are not just for design clarity — they also play an important role in the building permit process. In Norway, local municipalities require accurate documentation demonstrating how a new structure will fit into the landscape. Our visualizations support these applications by providing compelling, site-specific imagery that communicates architectural intent better than technical drawings alone.\n  "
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
              src={"/media/portfolio/dnda-as-03.jpg"}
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
              src={"/media/portfolio/dnda-as-04.jpg"}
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
