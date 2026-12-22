import LayoutBoard, {
  LoadingCurtain,
  SectionSpacer,
} from "@/components/LayoutBoard";
import SiteNavigation from "@/components/SiteNavigation";
import PageFrame from "@/components/PageFrame";
import SiteFooter from "@/components/SiteFooter";
export default function HomePage() {
  return (
    <PageFrame
      title="CRIA | High-end 3D architectural rendering studio"
      description={
        "CRIA creates photorealistic 3D renderings for architecture and interiors. Premium visualization services for architects, designers, and developers worldwide."
      }
      canonical="https://cria.team"
      stylesheet="home"
      shareImage="/media/share-home.jpg"
    >
      <LoadingCurtain />
      <SiteNavigation light />
      <section id="featured-project">
        <LayoutBoard>
          <div className="layout-item cover-media item-html">
            <div className="item-content">
              <a className="desktop-wrapper" href="/works/kalleso-arkitekter">
                <img
                  className="fade-image"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/4887b8c658d14e1cf49c282e323c850a346dec91-4000x2250.jpg?w=1920&auto=format"}
                  alt="Art Museum"
                  loading="lazy"
                />
              </a>
            </div>
          </div>
          <div className="layout-item project-client item-text">
            <div className="item-content">{"KALLESØ ARKITEKTER"}</div>
          </div>
          <div className="layout-item explore-link item-button">
            <a className="item-content" href="/works/kalleso-arkitekter">
              <div className="nav-label">
                <span className="button-label">{"EXPLORE"}</span>
              </div>
              <span className="button-outline"></span>
            </a>
          </div>
          <div className="layout-item project-location item-text">
            <div className="item-content">{"HELSINGØR, DENMARK"}</div>
          </div>
        </LayoutBoard>
      </section>
      <SiteNavigation />
      <SectionSpacer id="section-spacing" />
      <SectionSpacer id="section-spacing-2" />
      <section id="explore-works">
        <LayoutBoard>
          <div className="layout-item explore-link item-button">
            <a className="item-content" href="/works">
              <div className="nav-label">
                <span className="button-label">{"EXPLORE"}</span>
              </div>
              <span className="button-outline"></span>
            </a>
          </div>
          <div className="layout-item section-label item-text">
            <div className="item-content">{"WORKS"}</div>
          </div>
        </LayoutBoard>
      </section>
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
                src={"https://cdn.sanity.io/images/aiutoffh/content/903ce5424143dbeb17233c2b3f4b1e2509fa43a9-4000x2666.jpg?w=1280&auto=format"}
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
            href="/works/j3-architects"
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
                src={"https://cdn.sanity.io/images/aiutoffh/content/e5bd80f94369ddb2b8ad6dd20da14a5eb186e9c4-4000x2250.jpg?w=1280&auto=format"}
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
                {"J3 ARCHITECTS"}
              </div>
            </div>
          </a>
          <a
            href="/works/dnda-as"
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
            href="/works/foto"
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
                className="fade-image"
                src={"https://cdn.sanity.io/images/aiutoffh/content/903ce5424143dbeb17233c2b3f4b1e2509fa43a9-4000x2666.jpg?w=1280&auto=format"}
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
            href="/works/j3-architects"
            style={{
              gridColumn: "span 12",
              marginTop: "30px",
              display: "flex",
              flexDirection: "column",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div className="project-card-media">
              <img
                className="fade-image"
                src={"https://cdn.sanity.io/images/aiutoffh/content/e5bd80f94369ddb2b8ad6dd20da14a5eb186e9c4-4000x2250.jpg?w=1280&auto=format"}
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
                {"J3 ARCHITECTS"}
              </div>
            </div>
          </a>
          <a
            href="/works/dnda-as"
            style={{
              gridColumn: "span 12",
              marginTop: "30px",
              display: "flex",
              flexDirection: "column",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div className="project-card-media">
              <img
                className="fade-image"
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
      <SectionSpacer id="section-spacing-3" />
      <section id="our-partners">
        <LayoutBoard>
          <div className="layout-item section-label item-text">
            <div className="item-content">{"OUR PARTNERS"}</div>
          </div>
        </LayoutBoard>
      </section>
      <section id="studio-partners">
        <section
          className="partners-block"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          <div
            className="desktop-layout"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(12, 1fr)",
              gap: "10px",
              padding: "10px",
              alignItems: "center",
            }}
          >
            <div style={{ gridColumn: "span 3", display: "block" }}>
              <div
                style={{
                  height: "18vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "transparent",
                }}
              >
                <img
                  className="fade-image"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/1e6f8eece1c6dc7e838a8d9c30b87471cad00a53-1536x1024.png"}
                  alt="Partner 1"
                  loading="lazy"
                  style={{
                    maxWidth: "100%",
                    maxHeight: "100%",
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
            <div style={{ gridColumn: "span 3", display: "block" }}>
              <div
                style={{
                  height: "18vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  className="fade-image"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/6780318705fb632b5e099f81baca1181b7310d57-1536x1024.png"}
                  alt="Partner 2"
                  loading="lazy"
                  style={{
                    maxWidth: "100%",
                    maxHeight: "100%",
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
            <div style={{ gridColumn: "span 3", display: "block" }}>
              <div
                style={{
                  height: "18vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  className="fade-image"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/fa9cced02a7bd2ebba9995f321060b96a6b3f1c0-1536x1024.png"}
                  alt="Partner 3"
                  loading="lazy"
                  style={{
                    maxWidth: "100%",
                    maxHeight: "100%",
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
            <div style={{ gridColumn: "span 3", display: "block" }}>
              <div
                style={{
                  height: "18vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  className="fade-image"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/d61b1b5645c08c37be2b4bc39e7b84a0d9eee9f5-1772x503.png"}
                  alt="Solvinkeln Fastigheter"
                  loading="lazy"
                  style={{
                    maxWidth: "100%",
                    maxHeight: "100%",
                    width: "94%",
                    height: "40%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
            <div style={{ gridColumn: "span 4", display: "block" }}>
              <div
                style={{
                  height: "18vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  className="fade-image"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/7a33d6cec98a3f0cb35a9d96d6e151dac01c20bc-1536x1024.png"}
                  alt="Partner 5"
                  loading="lazy"
                  style={{
                    maxWidth: "100%",
                    maxHeight: "100%",
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
            <div style={{ gridColumn: "span 4", display: "block" }}>
              <div
                style={{
                  height: "18vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  className="fade-image"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/2c31d60e9378bd2b897f8e1d972518b6b730a9d4-1843x1024.png"}
                  alt="Partner 6"
                  loading="lazy"
                  style={{
                    maxWidth: "100%",
                    maxHeight: "100%",
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
            <div style={{ gridColumn: "span 4", display: "block" }}>
              <div
                style={{
                  height: "18vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  className="fade-image"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/b7d8f14ed40385d3c8af38606479c3004d5b4c12-1536x1024.png"}
                  alt="Partner 7"
                  loading="lazy"
                  style={{
                    maxWidth: "100%",
                    maxHeight: "100%",
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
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
            <div style={{ gridColumn: "span 6", display: "block" }}>
              <div
                style={{
                  height: "14vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  className="fade-image"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/1e6f8eece1c6dc7e838a8d9c30b87471cad00a53-1536x1024.png"}
                  alt="Partner 1"
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
            <div
              style={{
                gridColumn: "span 6",
                display: "block",
                marginTop: "10px",
              }}
            >
              <div
                style={{
                  height: "14vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  className="fade-image"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/6780318705fb632b5e099f81baca1181b7310d57-1536x1024.png"}
                  alt="Partner 2"
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
            <div
              style={{
                gridColumn: "span 6",
                display: "block",
                marginTop: "10px",
              }}
            >
              <div
                style={{
                  height: "14vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  className="fade-image"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/fa9cced02a7bd2ebba9995f321060b96a6b3f1c0-1536x1024.png"}
                  alt="Partner 3"
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
            <div
              style={{
                gridColumn: "span 6",
                display: "block",
                marginTop: "10px",
              }}
            >
              <div
                style={{
                  height: "14vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  className="fade-image"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/d61b1b5645c08c37be2b4bc39e7b84a0d9eee9f5-1772x503.png"}
                  alt="Solvinkeln Fastigheter"
                  loading="lazy"
                  style={{
                    width: "94%",
                    height: "40%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
            <div
              style={{
                gridColumn: "span 6",
                display: "block",
                marginTop: "10px",
              }}
            >
              <div
                style={{
                  height: "14vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  className="fade-image"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/7a33d6cec98a3f0cb35a9d96d6e151dac01c20bc-1536x1024.png"}
                  alt="Partner 5"
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
            <div
              style={{
                gridColumn: "span 6",
                display: "block",
                marginTop: "10px",
              }}
            >
              <div
                style={{
                  height: "14vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  className="fade-image"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/2c31d60e9378bd2b897f8e1d972518b6b730a9d4-1843x1024.png"}
                  alt="Partner 6"
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
            <div
              style={{
                gridColumn: "span 6",
                display: "block",
                marginTop: "10px",
              }}
            >
              <div
                style={{
                  height: "14vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  className="fade-image"
                  src={"https://cdn.sanity.io/images/aiutoffh/content/b7d8f14ed40385d3c8af38606479c3004d5b4c12-1536x1024.png"}
                  alt="Partner 7"
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
          </div>
        </section>
      </section>
      <SectionSpacer id="section-spacing-4" />
      <SiteFooter />
    </PageFrame>
  );
}
