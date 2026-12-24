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
              <ProjectCover src="https://cdn.sanity.io/images/aiutoffh/content/424a7f41552eae4c31ab0ae87cc598e326a7cddd-4000x2995.jpg?w=2560&auto=format" />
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
              <ProjectCover mobile src="https://cdn.sanity.io/images/aiutoffh/content/424a7f41552eae4c31ab0ae87cc598e326a7cddd-4000x2995.jpg?w=1280&auto=format" />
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
              gridColumn: "span 5",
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
              aspectRatio: "4000 / 2995",
              position: "relative",
            }}
          >
            <img
              className="fade-image"
              src={"https://cdn.sanity.io/images/aiutoffh/content/1a89dda95dab35be1ebb47d54b9d56233f3469aa-4000x2995.jpg?w=2560&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ display: "block", height: "auto", width: "100%" }}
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
              aspectRatio: "4000 / 2995",
              position: "relative",
            }}
          >
            <img
              className="fade-image"
              src={"https://cdn.sanity.io/images/aiutoffh/content/1a89dda95dab35be1ebb47d54b9d56233f3469aa-4000x2995.jpg?w=1280&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ display: "block", height: "auto", width: "100%" }}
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
              aspectRatio: "4000 / 2593",
              position: "relative",
            }}
          >
            <img
              className="fade-image"
              src={"https://cdn.sanity.io/images/aiutoffh/content/04d9e4ea7c0b6fec806ca6a69665a67a6b962dca-4000x2593.jpg?w=2560&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ display: "block", height: "auto", width: "100%" }}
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
              aspectRatio: "4000 / 2593",
              position: "relative",
            }}
          >
            <img
              className="fade-image"
              src={"https://cdn.sanity.io/images/aiutoffh/content/04d9e4ea7c0b6fec806ca6a69665a67a6b962dca-4000x2593.jpg?w=1280&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ display: "block", height: "auto", width: "100%" }}
            />
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing-4" />
      <SiteFooter />
    </PageFrame>
  );
}
