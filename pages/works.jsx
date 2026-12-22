import LayoutBoard, {
  LoadingCurtain,
  SectionSpacer,
} from "@/components/LayoutBoard";
import SiteNavigation from "@/components/SiteNavigation";
import PageFrame from "@/components/PageFrame";
import SiteFooter from "@/components/SiteFooter";
export default function WorksPage() {
  return (
    <PageFrame
      title="Works"
      description={
        "Explore CRIA’s portfolio of high-end 3D architectural renderings. Photorealistic visuals for residential, commercial, and interior design projects."
      }
      canonical="https://cria.team/works"
      stylesheet="works"
      shareImage="/media/share-works.jpg"
    >
      <LoadingCurtain />
      <SiteNavigation />
      <SectionSpacer id="section-spacing" />
      <section id="works">
        <LayoutBoard>
          <div className="layout-item desktop-works item-text">
            <div className="item-content">{"WORKS"}</div>
          </div>
        </LayoutBoard>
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
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <a
            href="/works/j3-architects"
            style={{
              gridColumn: "span 12",
              display: "flex",
              flexDirection: "column",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div style={{ height: "80vh" }}>
              <img
                src={"https://cdn.sanity.io/images/aiutoffh/content/e5bd80f94369ddb2b8ad6dd20da14a5eb186e9c4-4000x2250.jpg?w=2560&auto=format"}
                alt="Описание изображения"
                loading="lazy"
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ marginTop: "10px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700" }}>
                {"WASHINGTON, DC"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: "400",
                  marginTop: "5px",
                }}
              >
                {"J3 ARCHITECTSC"}
              </div>
            </div>
          </a>
        </div>
        <div
          className="mobile-layout"
          style={{
            display: "none",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "10px",
            padding: "10px",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <a
            href="/works/j3-architects"
            style={{
              gridColumn: "span 12",
              display: "flex",
              flexDirection: "column",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div className="project-card-media">
              <img
                src={"https://cdn.sanity.io/images/aiutoffh/content/e5bd80f94369ddb2b8ad6dd20da14a5eb186e9c4-4000x2250.jpg?w=2560&auto=format"}
                alt="Описание изображения"
                loading="lazy"
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ marginTop: "10px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700" }}>
                {"WASHINGTON, DC"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: "400",
                  marginTop: "5px",
                }}
              >
                {"J3 ARCHITECTSC"}
              </div>
            </div>
          </a>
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
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <a
            href="/works/kalleso-arkitekter"
            style={{
              gridColumn: "span 4",
              display: "flex",
              flexDirection: "column",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div style={{ height: "40vh" }}>
              <img
                src={"https://cdn.sanity.io/images/aiutoffh/content/4887b8c658d14e1cf49c282e323c850a346dec91-4000x2250.jpg?w=1280&auto=format"}
                alt="Описание изображения"
                loading="lazy"
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ marginTop: "10px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700" }}>
                {"HELSINGØR, DENMARK"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: "400",
                  marginTop: "5px",
                }}
              >
                {"KALLESØ ARKITEKTER"}
              </div>
            </div>
          </a>
          <a
            href="/works/foto"
            style={{
              gridColumn: "span 4",
              display: "flex",
              flexDirection: "column",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div style={{ height: "40vh" }}>
              <img
                className="fade-image"
                src={"https://cdn.sanity.io/images/aiutoffh/content/cc1ab9e5ab4828cbf7331637e03677ffbe8c8f48-4000x2667.jpg?w=1280&auto=format"}
                alt="Описание изображения"
                loading="lazy"
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ marginTop: "10px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700" }}>
                {"NESSØDEN, NORWAY"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: "400",
                  marginTop: "5px",
                }}
              >
                {"FOTOETCETERA AS"}
              </div>
            </div>
          </a>
          <a
            href="/solvinkeln-fastigheter"
            style={{
              gridColumn: "span 4",
              display: "flex",
              flexDirection: "column",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div style={{ height: "40vh" }}>
              <img
                src={"https://cdn.sanity.io/images/aiutoffh/content/ecd3768f2d3a2971f3cc0abf1998dfd6370fe4a5-4000x2505.jpg?w=1280&auto=format"}
                alt="Kitchen in Storskogen, Sweden"
                loading="lazy"
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ marginTop: "10px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700" }}>
                {"STORSKOGEN, SWEDEN"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: "400",
                  marginTop: "5px",
                }}
              >
                {"SOLVINKELN FASTIGHETER"}
              </div>
            </div>
          </a>
        </div>
        <div
          className="mobile-layout"
          style={{
            display: "none",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "10px",
            padding: "10px",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <a
            href="/works/kalleso-arkitekter"
            style={{
              gridColumn: "span 12",
              display: "flex",
              flexDirection: "column",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div className="project-card-media">
              <img
                src={"https://cdn.sanity.io/images/aiutoffh/content/4887b8c658d14e1cf49c282e323c850a346dec91-4000x2250.jpg?w=1280&auto=format"}
                alt="Описание изображения"
                loading="lazy"
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ marginTop: "10px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700" }}>
                {"HELSINGØR, DENMARK"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: "400",
                  marginTop: "5px",
                }}
              >
                {"KALLESØ ARKITEKTER"}
              </div>
            </div>
          </a>
          <a
            href="/works/foto"
            style={{
              gridColumn: "span 12",
              display: "flex",
              flexDirection: "column",
              marginTop: "30px",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div className="project-card-media">
              <img
                className="fade-image"
                src={"https://cdn.sanity.io/images/aiutoffh/content/cc1ab9e5ab4828cbf7331637e03677ffbe8c8f48-4000x2667.jpg?w=1280&auto=format"}
                alt="Описание изображения"
                loading="lazy"
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ marginTop: "10px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700" }}>
                {"NESSØDEN, NORWAY"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: "400",
                  marginTop: "5px",
                }}
              >
                {"FOTOETCETERA AS"}
              </div>
            </div>
          </a>
          <a
            href="/solvinkeln-fastigheter"
            style={{
              gridColumn: "span 12",
              display: "flex",
              flexDirection: "column",
              marginTop: "30px",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div className="project-card-media">
              <img
                src={"https://cdn.sanity.io/images/aiutoffh/content/ecd3768f2d3a2971f3cc0abf1998dfd6370fe4a5-4000x2505.jpg?w=1280&auto=format"}
                alt="Kitchen in Storskogen, Sweden"
                loading="lazy"
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ marginTop: "10px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700" }}>
                {"STORSKOGEN, SWEDEN"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: "400",
                  marginTop: "5px",
                }}
              >
                {"SOLVINKELN FASTIGHETER"}
              </div>
            </div>
          </a>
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
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <a
            href="/works/dnda-as"
            style={{
              gridColumn: "span 12",
              display: "flex",
              flexDirection: "column",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div style={{ height: "80vh" }}>
              <img
                src={"https://cdn.sanity.io/images/aiutoffh/content/424a7f41552eae4c31ab0ae87cc598e326a7cddd-4000x2995.jpg?w=2560&auto=format"}
                alt="Описание изображения"
                loading="lazy"
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ marginTop: "10px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700" }}>
                {"DRØBAK, NORWAY"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: "400",
                  marginTop: "5px",
                }}
              >
                {"HILDRING"}
              </div>
            </div>
          </a>
        </div>
        <div
          className="mobile-layout"
          style={{
            display: "none",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "10px",
            padding: "10px",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <a
            href="/works/dnda-as"
            style={{
              gridColumn: "span 12",
              display: "flex",
              flexDirection: "column",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div className="project-card-media">
              <img
                src={"https://cdn.sanity.io/images/aiutoffh/content/424a7f41552eae4c31ab0ae87cc598e326a7cddd-4000x2995.jpg?w=1280&auto=format"}
                alt="Описание изображения"
                loading="lazy"
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ marginTop: "10px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700" }}>
                {"DRØBAK, NORWAY"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: "400",
                  marginTop: "5px",
                }}
              >
                {"HILDRING"}
              </div>
            </div>
          </a>
        </div>
      </section>
      <SectionSpacer id="section-spacing-5" />
      <SiteFooter />
    </PageFrame>
  );
}
