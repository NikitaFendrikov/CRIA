export default function SiteFooter() {
  return (
    <footer id="site-footer">
      <div className="footer">
        <div className="footer-section" style={{ gridColumn: "span 3" }}>
          <div className="section-heading">{"NAVIGATION"}</div>
          <a href="/works" className="hover-line">
            {"WORKS"}
          </a>
          <a href="/about" className="hover-line">
            {"ABOUT"}
          </a>
          <a href="/get-in-touch" className="hover-line">
            {"GET IN TOUCH"}
          </a>
          <a href="/faq" className="hover-line">
            {"FAQ"}
          </a>
        </div>
        <div className="footer-section" style={{ gridColumn: "span 3" }}>
          <div className="section-heading">{"FOLLOW US"}</div>
          <a
            href="https://www.instagram.com/cria.team/"
            className="hover-line"
            target="_blank"
            rel="noopener noreferrer"
          >
            {"INSTAGRAM"}
          </a>
          <a
            href="https://www.facebook.com/share/19v3S11zzL/?mibextid=wwXIfr"
            className="hover-line"
            target="_blank"
            rel="noopener noreferrer"
          >
            {"FACEBOOK"}
          </a>
          <a
            href="https://www.linkedin.com/company/criateam/"
            className="hover-line"
            target="_blank"
            rel="noopener noreferrer"
          >
            {"LINKEDIN"}
          </a>
        </div>
        <div className="footer-section" style={{ gridColumn: "span 3" }}>
          <div className="section-heading">{"CONTACTS"}</div>
          <a href="mailto:hi@cria.team" className="hover-line">
            {"HI@CRIA.TEAM"}
          </a>
          <a href="tel:+995574232867" className="hover-line">
            {"+995 574 232 867"}
          </a>
          <a className="hover-line">{"GEORGIA, TBILISI, POLICE LANE I, N5"}</a>
        </div>
        <div style={{ gridColumn: "span 3" }}></div>
        <div className="footer-copyright" style={{ gridColumn: "span 2" }}>
          {"\n    © 2026 CRIA\n  "}
        </div>
      </div>
    </footer>
  );
}
