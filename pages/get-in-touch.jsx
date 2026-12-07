import { LoadingCurtain, SectionSpacer } from "@/components/LayoutBoard";
import SiteNavigation from "@/components/SiteNavigation";
import PageFrame from "@/components/PageFrame";
import SiteFooter from "@/components/SiteFooter";
export default function GetInTouchPage() {
  return (
    <PageFrame
      title="Get in touch"
      description={
        "Contact CRIA for high-end 3D rendering services. Let’s discuss your architectural or interior project and bring your vision to life."
      }
      canonical="https://cria.team/get-in-touch"
      stylesheet="get-in-touch"
      shareImage="/media/share-get-in-touch.jpg"
    >
      <LoadingCurtain />
      <SiteNavigation />
      <SectionSpacer id="section-spacing" />
      <section id="editorial-content">
        <section className="get-in-touch-block">
          <div className="grid-layout">
            <div className="get-in-touch-heading">{"GET IN TOUCH"}</div>
            <div className="get-in-touch-content">
              <p>
                {
                  "Contact us directly to discuss your project, request a consultation, or get support with technical specifications."
                }
              </p>
              <p>
                {
                  "For collaboration or press inquiries, reach out through our contacts and media network."
                }
              </p>
            </div>
          </div>
        </section>
      </section>
      <SectionSpacer id="section-spacing-2" />
      <section id="editorial-content-2">
        <section className="contact-info-block">
          <div className="grid-layout">
            <div className="contact-heading">{"OUR CONTACTS"}</div>
            <div className="contact-info">
              <a href="mailto:hi@cria.team" className="contact-row">
                <div className="contact-label">{"EMAIL"}</div>
                <div className="contact-value">{"HI@CRIA.TEAM"}</div>
              </a>
              <a href="tel:+995574232867" className="contact-row">
                <div className="contact-label">{"PHONE"}</div>
                <div className="contact-value">{"+995 574 232 867"}</div>
              </a>
              <a className="contact-row">
                <div className="contact-label">{"ADDRESS"}</div>
                <div className="contact-value">
                  {"GEORGIA, TBILISI, POLICE LANE I, N5"}
                </div>
              </a>
            </div>
          </div>
        </section>
      </section>
      <SectionSpacer id="section-spacing-3" />
      <SiteFooter />
    </PageFrame>
  );
}
