import LayoutBoard, {
  LoadingCurtain,
  SectionSpacer,
} from "@/components/LayoutBoard";
import ProjectCover from "@/components/ProjectCover";
import SiteNavigation from "@/components/SiteNavigation";
import PageFrame from "@/components/PageFrame";
import SiteFooter from "@/components/SiteFooter";

function WideRender({ id, src, alt }) {
  return (
  <section id={id}>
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
          src={src + "?w=2560&auto=format"}
          alt={alt}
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
          src={src + "?w=1280&auto=format"}
          alt={alt}
          loading="lazy"
          style={{ height: "100%", width: "100%", objectFit: "cover" }}
        />
      </div>
    </div>
  </section>
  );
}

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
              <ProjectCover src="https://cdn.sanity.io/images/aiutoffh/content/cc1ab9e5ab4828cbf7331637e03677ffbe8c8f48-4000x2667.jpg?w=2560&auto=format" />
            </div>
          </div>
          <div className="layout-item cover-shade item-shape">
            <div className="item-content"> </div>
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
              <ProjectCover mobile src="https://cdn.sanity.io/images/aiutoffh/content/cc1ab9e5ab4828cbf7331637e03677ffbe8c8f48-4000x2667.jpg?w=1440&auto=format" />
            </div>
          </div>
          <div className="layout-item cover-shade item-shape">
            <div className="item-content"> </div>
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
      <WideRender
        id="image-grid"
        src="https://cdn.sanity.io/images/aiutoffh/content/a736f53a6c695e439e5de3e302747ad8329c581a-6000x4000.jpg"
        alt="Aerial view of the three houses"
      />
      <section id="section-spacing-2" className="desktop-section">
        <LayoutBoard></LayoutBoard>
      </section>
      <section id="image-grid-2">
        <div className="desktop-layout gallery-desktop">
          <div className="gallery-item-desktop">
            <div className="gallery-image gallery-image-desktop">
              <img
                src={"https://cdn.sanity.io/images/aiutoffh/content/749a19e1313ec00786716715dba32241cc7d40af-6000x4000.jpg?w=1280&auto=format"}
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
                src={"https://cdn.sanity.io/images/aiutoffh/content/749a19e1313ec00786716715dba32241cc7d40af-6000x4000.jpg?w=1280&auto=format"}
                alt="Описание изображения"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing-3" />
      <WideRender
        id="house-exterior"
        src="https://cdn.sanity.io/images/aiutoffh/content/903ce5424143dbeb17233c2b3f4b1e2509fa43a9-4000x2666.jpg"
        alt="Two hillside houses viewed from the road"
      />
      <SectionSpacer id="before-interiors" />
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
      <WideRender
        id="image-grid-3"
        src="https://cdn.sanity.io/images/aiutoffh/content/e4644822294796d1a6c40d76b30412fa846e989c-4000x2664.png"
        alt="Rooftop terrace overlooking the fjord"
      />
      <SectionSpacer id="before-kitchen" />
      <section id="kitchen-pair">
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
              src={"https://cdn.sanity.io/images/aiutoffh/content/f205aca378d6c0c2290fe43a43ba7415160cd164-4000x2667.jpg?w=1440&auto=format"}
              alt="Oak kitchen island facing the window"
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
                src={"https://cdn.sanity.io/images/aiutoffh/content/4b16dab03cf46e935cadf595a33787c8923660e1-4000x2667.jpg?w=980&auto=format"}
                alt="Dining area beside the kitchen"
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
              src={"https://cdn.sanity.io/images/aiutoffh/content/f205aca378d6c0c2290fe43a43ba7415160cd164-4000x2667.jpg?w=1280&auto=format"}
              alt="Oak kitchen island facing the window"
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
              src={"https://cdn.sanity.io/images/aiutoffh/content/4b16dab03cf46e935cadf595a33787c8923660e1-4000x2667.jpg?w=1280&auto=format"}
              alt="Dining area beside the kitchen"
              loading="lazy"
              style={{ height: "100%", width: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>
      <SectionSpacer id="before-living-room" />
      <WideRender
        id="living-room"
        src="https://cdn.sanity.io/images/aiutoffh/content/0d5e62aaf8734b760a5c6399c9fdccb5ff77bb17-4000x2250.jpg"
        alt="Living room with panoramic views of the Oslofjord"
      />
      <SectionSpacer id="section-spacing-5" />
      <SiteFooter />
    </PageFrame>
  );
}
