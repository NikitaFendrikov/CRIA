import LayoutBoard, {
  LoadingCurtain,
  SectionSpacer,
} from "@/components/LayoutBoard";
import ProjectCover from "@/components/ProjectCover";
import SiteNavigation from "@/components/SiteNavigation";
import PageFrame from "@/components/PageFrame";
import SiteFooter from "@/components/SiteFooter";
export default function J3ArchitectsPage() {
  return (
    <PageFrame
      title="WASHINGTON, DC"
      description={
        "The house features a modern, low-profile structure with large glass openings that connect the interior to the surrounding landscape. Warm lighting and natural stone elements highlight the cozy yet sophisticated atmosphere. "
      }
      canonical="https://cria.team/works/j3-architects"
      stylesheet="j3-architects"
      shareImage="/media/share-j3-architects.jpg"
    >
      <LoadingCurtain />
      <SiteNavigation />
      <section id="project-hero" className="desktop-section">
        <LayoutBoard>
          <div className="layout-item cover-media item-html">
            <div className="item-content">
              <ProjectCover src="https://cdn.sanity.io/images/aiutoffh/content/e5bd80f94369ddb2b8ad6dd20da14a5eb186e9c4-4000x2250.jpg?w=2560&auto=format" />
            </div>
          </div>
          <div className="layout-item project-client item-text">
            <div className="item-content">{"J3 ARCHITECTSC"}</div>
          </div>
          <div className="layout-item project-location item-text">
            <div className="item-content">{"WASHINGTON, DC"}</div>
          </div>
        </LayoutBoard>
      </section>
      <section id="mobile-project-hero" className="mobile-section">
        <LayoutBoard>
          <div className="layout-item cover-media item-html">
            <div className="item-content">
              <ProjectCover mobile src="https://cdn.sanity.io/images/aiutoffh/content/e5bd80f94369ddb2b8ad6dd20da14a5eb186e9c4-4000x2250.jpg?w=1280&auto=format" />
            </div>
          </div>
          <div className="layout-item project-client item-text">
            <div className="item-content">{"J3 ARCHITECTSC"}</div>
          </div>
          <div className="layout-item project-location item-text">
            <div className="item-content">{"WASHINGTON, DC"}</div>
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
              "\n    This residential project is located in Walla Walla, Washington, and was designed by the architectural firm J3 Architects. The house features a modern, low-profile structure with large glass openings that connect the interior to the surrounding landscape. Warm lighting and natural stone elements highlight the cozy yet sophisticated atmosphere. Part of the visualization process was enhanced using AI tools to speed up the workflow and refine visual details. The final render captures the balance between contemporary design and natural textures.\n  "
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
              "\n     This residential project is located in Walla Walla, Washington, and was designed by the architectural firm J3 Architects. The house features a modern, low-profile structure with large glass openings that connect the interior to the surrounding landscape. Warm lighting and natural stone elements highlight the cozy yet sophisticated atmosphere. Part of the visualization process was enhanced using AI tools to speed up the workflow and refine visual details. The final render captures the balance between contemporary design and natural textures.\n  "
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
              aspectRatio: "16 / 9",
              position: "relative",
            }}
          >
            <img
              className="fade-image"
              src={"https://cdn.sanity.io/images/aiutoffh/content/fe8ec8e48a8737753efea259722805e932d5d8bd-4000x2250.jpg?w=2560&auto=format"}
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
              aspectRatio: "16 / 9",
              position: "relative",
            }}
          >
            <img
              className="fade-image"
              src={"https://cdn.sanity.io/images/aiutoffh/content/fe8ec8e48a8737753efea259722805e932d5d8bd-4000x2250.jpg?w=1280&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ display: "block", height: "auto", width: "100%" }}
            />
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing-2" />
      <SiteFooter />
    </PageFrame>
  );
}
