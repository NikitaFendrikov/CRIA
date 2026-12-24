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
              <ProjectCover src="https://cdn.sanity.io/images/aiutoffh/content/4887b8c658d14e1cf49c282e323c850a346dec91-4000x2250.jpg?w=2560&auto=format" />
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
                tabletSrc="https://cdn.sanity.io/images/aiutoffh/content/4887b8c658d14e1cf49c282e323c850a346dec91-4000x2250.jpg?w=1920&auto=format"
                src="https://cdn.sanity.io/images/aiutoffh/content/3f08c3e181525c065712b18f61ba79478ace969f-2250x3000.jpg?w=980&auto=format"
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
            gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
            gap: "10px",
            padding: "10px",
          }}
        >
          <div
            style={{
              gridColumn: "span 6",
              alignSelf: "center",
              position: "relative",
            }}
          >
            <img
              width={4000}
              height={2250}
              src={"https://cdn.sanity.io/images/aiutoffh/content/d5d5d4ccecce00b9d5a4311b80ec84267e1985d4-4000x2250.jpg?w=1440&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ display: "block", width: "100%", height: "auto" }}
            />
          </div>
          <div style={{ gridColumn: "span 1" }}></div>
          <div
            style={{
              gridColumn: "span 4",
              alignSelf: "center",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              width={4000}
              height={2250}
              src={"https://cdn.sanity.io/images/aiutoffh/content/ca764f3139ecfab57f8b8ab7ef9ad48281e99eff-4000x2250.jpg?w=980&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ display: "block", width: "100%", height: "auto" }}
            />
          </div>
          <div style={{ gridColumn: "span 1" }}></div>
        </div>
        <div
          className="mobile-layout"
          style={{
            display: "none",
            gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
            gap: "10px",
            padding: "10px",
          }}
        >
          <div
            style={{
              gridColumn: "span 12",
              aspectRatio: "auto",
              position: "relative",
            }}
          >
            <img
              width={4000}
              height={2250}
              src={"https://cdn.sanity.io/images/aiutoffh/content/d5d5d4ccecce00b9d5a4311b80ec84267e1985d4-4000x2250.jpg?w=1280&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ display: "block", width: "100%", height: "auto" }}
            />
          </div>
          <div
            style={{
              gridColumn: "span 12",
              aspectRatio: "auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: "25px",
            }}
          >
            <img
              width={4000}
              height={2250}
              src={"https://cdn.sanity.io/images/aiutoffh/content/ca764f3139ecfab57f8b8ab7ef9ad48281e99eff-4000x2250.jpg?w=1280&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ display: "block", width: "100%", height: "auto" }}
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
            gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
            gap: "10px",
            padding: "10px",
          }}
        >
          <div
            style={{
              gridColumn: "span 12",
              aspectRatio: "auto",
              position: "relative",
            }}
          >
            <img
              width={4000}
              height={2250}
              src={"https://cdn.sanity.io/images/aiutoffh/content/533e086a742858f0d8a82fce784515630932d063-4000x2250.jpg?w=2560&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ display: "block", width: "100%", height: "auto" }}
            />
          </div>
        </div>
        <div
          className="mobile-layout"
          style={{
            display: "none",
            gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
            gap: "10px",
            padding: "10px",
          }}
        >
          <div
            style={{
              gridColumn: "span 12",
              aspectRatio: "auto",
              position: "relative",
            }}
          >
            <img
              width={4000}
              height={2250}
              src={"https://cdn.sanity.io/images/aiutoffh/content/533e086a742858f0d8a82fce784515630932d063-4000x2250.jpg?w=1280&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ display: "block", width: "100%", height: "auto" }}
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
            gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
            gap: "10px",
            padding: "10px",
          }}
        >
          <div style={{ gridColumn: "span 1" }}></div>
          <div
            style={{
              gridColumn: "span 4",
              alignSelf: "center",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              width={4000}
              height={2250}
              src={"https://cdn.sanity.io/images/aiutoffh/content/7ac3cfd17d8b20055ca6bf3809529fd6bb959e43-4000x2250.jpg?w=960&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ display: "block", width: "100%", height: "auto" }}
            />
          </div>
          <div style={{ gridColumn: "span 1" }}></div>
          <div
            style={{
              gridColumn: "span 6",
              alignSelf: "center",
              position: "relative",
            }}
          >
            <img
              width={3989}
              height={2250}
              src={"https://cdn.sanity.io/images/aiutoffh/content/6c6b597f45cd1c0442e27a8988274b02c988d000-3989x2250.jpg?w=1440&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ display: "block", width: "100%", height: "auto" }}
            />
          </div>
        </div>
        <div
          className="mobile-layout"
          style={{
            display: "none",
            gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
            gap: "10px",
            padding: "10px",
          }}
        >
          <div
            style={{
              gridColumn: "span 12",
              aspectRatio: "auto",
              position: "relative",
            }}
          >
            <img
              width={4000}
              height={2250}
              src={"https://cdn.sanity.io/images/aiutoffh/content/7ac3cfd17d8b20055ca6bf3809529fd6bb959e43-4000x2250.jpg?w=1280&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ display: "block", width: "100%", height: "auto" }}
            />
          </div>
          <div
            style={{
              gridColumn: "span 12",
              aspectRatio: "auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: "25px",
            }}
          >
            <img
              width={3989}
              height={2250}
              src={"https://cdn.sanity.io/images/aiutoffh/content/6c6b597f45cd1c0442e27a8988274b02c988d000-3989x2250.jpg?w=1280&auto=format"}
              alt="Описание изображения"
              loading="lazy"
              style={{ display: "block", width: "100%", height: "auto" }}
            />
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing-5" />
      <SiteFooter />
    </PageFrame>
  );
}
