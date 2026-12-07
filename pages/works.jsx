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
                src={"/media/portfolio/works-01.jpg"}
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
            <div style={{ height: "50vh" }}>
              <img
                src={"/media/portfolio/works-01.jpg"}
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
                src={"/media/portfolio/about-03.jpg"}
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
                src={"/media/portfolio/home-02.jpg"}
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
            href="/works/reve-partners"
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
                src={"/media/portfolio/works-02.jpg"}
                alt="Описание изображения"
                loading="lazy"
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ marginTop: "10px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700" }}>
                {"LOS-ANGELES, CA"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: "400",
                  marginTop: "5px",
                }}
              >
                {"REVE PARTNERS"}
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
            <div style={{ height: "30vh" }}>
              <img
                src={"/media/portfolio/about-03.jpg"}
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
            <div style={{ height: "30vh" }}>
              <img
                className="fade-image"
                src={"/media/portfolio/home-02.jpg"}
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
            href="/works/reve-partners"
            style={{
              gridColumn: "span 12",
              display: "flex",
              flexDirection: "column",
              marginTop: "30px",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div style={{ height: "30vh" }}>
              <img
                src={"/media/portfolio/works-02.jpg"}
                alt="Описание изображения"
                loading="lazy"
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ marginTop: "10px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700" }}>
                {"LOS-ANGELES, CA"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: "400",
                  marginTop: "5px",
                }}
              >
                {"REVE PARTNERS"}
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
                src={"/media/portfolio/works-03.jpg"}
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
            <div style={{ height: "50vh" }}>
              <img
                src={"/media/portfolio/home-04.jpg"}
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
