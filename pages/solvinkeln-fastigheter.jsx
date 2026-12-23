import { LoadingCurtain, SectionSpacer } from "@/components/LayoutBoard";
import PageFrame from "@/components/PageFrame";
import SiteNavigation from "@/components/SiteNavigation";
import SiteFooter from "@/components/SiteFooter";
import styles from "@/styles/Storskogen.module.css";

const kitchen = "ecd3768f2d3a2971f3cc0abf1998dfd6370fe4a5-4000x2505";
const rear = "2f71d296b14ece5841887effbacc6d4d0f8d452d-5120x2880";
const dining = "d53bc230b40f6321a53a8703cbe924fa47a059f5-2960x3700";
const bedroom = "42559e857693f752d90aa7d87373746520abc286-7400x4618";
const front = "c76972c4df34071b0a5c4153f6d3ed1bea9d743b-4000x2252";
const living = "1950059f1e45933b3caba6aa57e8ffc40d21b58c-7400x4618";
const title = "STORSKOGEN, SWEDEN";

function imageUrl(asset, width) {
  return `https://cdn.sanity.io/images/aiutoffh/content/${asset}.jpg?w=${width}&auto=format`;
}

function Hero() {
  return (
    <section id="project-hero" className={styles.hero}>
      <picture>
        <source media="(max-width: 767px)" srcSet={imageUrl(kitchen, 1440)} />
        <source media="(max-width: 1023px)" srcSet={imageUrl(kitchen, 1920)} />
        <img src={imageUrl(kitchen, 2560)} width="4000" height="2505"
          alt="Dark timber kitchen with a stone island" fetchPriority="high" />
      </picture>
      <div className={styles.caption}>
        <strong>{title}</strong>
        <span>SOLVINKELN FASTIGHETER</span>
      </div>
    </section>
  );
}

function Render({ asset, alt, wide = false }) {
  return (
    <picture className={wide ? styles.wide : styles.detail}>
      {wide && <source media="(min-width: 1024px)" srcSet={imageUrl(asset, 2560)} />}
      <img src={imageUrl(asset, 1280)} alt={alt} loading="lazy" />
    </picture>
  );
}

export default function StorskogenPage() {
  return (
    <PageFrame
      title={title}
      description="Architectural visualizations of fourteen Swedish townhouses by MAY Arkitektur, created by CRIA for Solvinkeln Fastigheter."
      canonical="https://cria.team/solvinkeln-fastigheter"
      stylesheet="kalleso-arkitekter"
      shareImage={imageUrl(kitchen, 1280)}
    >
      <SiteNavigation />
      <LoadingCurtain />
      <Hero />
      <main className={styles.story}>
        <div className={styles.intro}>
          <p>
            Designed by MAY Arkitektur, Storskogen is a collection of fourteen
            contemporary townhouses on the edge of a Swedish pine forest. For
            Solvinkeln Fastigheter, CRIA created a series of architectural
            visualizations exploring the relationship between Scandinavian
            simplicity, natural materials, and everyday living.
          </p>
        </div>
        <SectionSpacer id="section-spacing" />
        <div className={styles.gallery}>
          <Render wide asset={rear} alt="Timber townhouses with garden terraces at dusk" />
          <div className={styles.split}>
            <Render asset={dining} alt="Dark timber dining table overlooking the sunlit living room" />
            <p>
              Working closely with the client, we developed a warm, understated
              palette of sand, taupe, and earthy browns. Natural wood, stone,
              linen, and softly textured fabrics bring depth to the interiors,
              while carefully placed objects and greenery give each space a
              lived-in character.
            </p>
          </div>
          <Render wide asset={bedroom} alt="Bedroom in soft neutral tones with a pendant light above the bed" />
        </div>
        <SectionSpacer id="section-spacing-2" />
        <div className={styles.closing}>
          <p>
            Particular attention was given to natural light, from soft shadows
            across the interiors to the changing character of timber façades.
            Our aim was to capture the quiet beauty of everyday life and help
            future residents imagine themselves at home.
          </p>
        </div>
        <SectionSpacer id="section-spacing-3" />
        <div className={styles.finalImages}>
          <div className="desktop-section">
            <Render wide asset={front} alt="Street-facing entrances and glass balconies framed by pale timber" />
            <SectionSpacer id="section-spacing-4" />
          </div>
          <Render wide asset={living} alt="Living and dining room opening onto a sunlit garden" />
        </div>
      </main>
      <SectionSpacer id="section-spacing-5" />
      <SiteFooter />
    </PageFrame>
  );
}
