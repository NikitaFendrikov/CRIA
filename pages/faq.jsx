import LayoutBoard, {
  LoadingCurtain,
  SectionSpacer,
} from "@/components/LayoutBoard";
import FaqItem from "@/components/FaqItem";
import SiteNavigation from "@/components/SiteNavigation";
import PageFrame from "@/components/PageFrame";
import SiteFooter from "@/components/SiteFooter";
export default function FaqPage() {
  return (
    <PageFrame
      title="FAQ"
      description={
        "Find answers to common questions about CRIA’s 3D rendering services, workflow and delivery for architectural and interior projects."
      }
      canonical="https://cria.team/faq"
      stylesheet="faq"
      shareImage="/media/share-faq.jpg"
    >
      <LoadingCurtain />
      <SiteNavigation />
      <SectionSpacer id="section-spacing" />
      <section id="faq">
        <LayoutBoard>
          <div className="layout-item section-label item-text">
            <div className="item-content">{"FAQ"}</div>
          </div>
        </LayoutBoard>
      </section>
      <SectionSpacer id="section-spacing-2" />
      <section id="faq-list">
        <div className="faq-wrapper">
          <div className="faq-left">
            <div className="faq-heading">{"GENERAL"}</div>
          </div>
          <div className="faq-right">
            <FaqItem question="WHAT IS NEEDED TO START THE PROJECT?">
              {
                "\n          To begin, we need architectural drawings or a 3D model of the project. We accept models in any common format (such as .dwg, .skp, .3ds, .fbx, .rvt, etc.).\n          "
              }
              <br />
              {
                "It’s also helpful if you can send us some reference images or visuals you like — this gives us a better understanding of the desired mood, style, and materials.\n        "
              }
            </FaqItem>
            <FaqItem question="HOW LONG DOES A 3D RENDER TAKE?">
              {
                "\n          An interior rendering usually takes around 7 days, while an exterior rendering takes 10–14 days.\n          "
              }
              <br />
              {
                "However, to give a more accurate timeline, we need to review the project brief and materials first.\n        "
              }
            </FaqItem>
            <FaqItem question="WHAT SOFTWARE DO YOU USE?">
              {
                "\n          We work with 3ds Max, AutoCAD, Photoshop, and AI-powered tools to ensure high-quality and efficient production.\n        "
              }
            </FaqItem>
          </div>
        </div>
      </section>
      <SectionSpacer id="section-spacing-3" />
      <section id="editorial-content">
        <section className="contact-info-block">
          <div className="grid-layout">
            <div className="contact-heading">{"HAVE QUESTIONS LEFT?"}</div>
            <div className="contact-info">
              <a href="mailto:hi@cria.team" className="contact-row">
                <div className="contact-label">{"EMAIL"}</div>
                <div className="contact-value">{"HI@CRIA.TEAM"}</div>
              </a>
              <a href="tel:+995574232867" className="contact-row">
                <div className="contact-label">{"PHONE"}</div>
                <div className="contact-value">{"+995 574 232 867"}</div>
              </a>
            </div>
          </div>
        </section>
      </section>
      <SectionSpacer id="section-spacing-4" />
      <SiteFooter />
    </PageFrame>
  );
}
