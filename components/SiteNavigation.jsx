import { useState } from "react";
const destinations = {
  works: "/works",
  about: "/about",
  faq: "/faq",
  contact: "/get-in-touch",
};
const entries = [
  ["works", "WORKS", "desktop-works"],
  ["logo", "", "studio-logo"],
  ["about", "ABOUT", "desktop-about"],
  ["close", "×", "close-menu", "open", 200],
  ["open", "MENU", "open-menu", "closed", 200],
  ["faq", "FAQ", "desktop-faq"],
  ["contact", "GET IN TOUCH", "desktop-contact"],
  ["faq", "FAQ", "mobile-faq", "open", 400],
  ["about", "ABOUT", "mobile-about", "open", 200],
  ["works", "WORKS", "mobile-works", "open", 100],
  ["contact", "GET IN TOUCH", "mobile-contact", "open", 300],
];
export default function SiteNavigation({ light = false }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <nav
      id={light ? "light-navigation" : "dark-navigation"}
      aria-label="Main navigation"
      data-expanded={expanded}
    >
      <div className="layout-board">
        <div className="board-backdrop" />
        <div className="board-overlay" />
        {entries.map(([key, label, position, state, duration]) => {
          const toggle = key === "open" || key === "close";
          const content = (
            <>
              <span className="nav-label">
                <span className="button-label">{label}</span>
              </span>
              <span className="button-outline" />
            </>
          );
          return (
            <div
              key={position}
              className={
                "layout-item " +
                position +
                " " +
                (key === "logo" ? "item-image" : "item-button")
              }
              data-menu-state={state}
              style={
                duration ? { transitionDuration: duration + "ms" } : undefined
              }
            >
              {key === "logo" ? (
                <a className="item-content" href="/">
                  <img
                    className="brand-image"
                    src={"/media/logo-" + (light ? "white" : "black") + ".svg"}
                    alt="CRIA"
                  />
                </a>
              ) : toggle ? (
                <button
                  className="item-content"
                  type="button"
                  aria-expanded={expanded}
                  aria-label={key + " menu"}
                  onClick={() => setExpanded(key === "open")}
                >
                  {content}
                </button>
              ) : (
                <a className="item-content" href={destinations[key]}>
                  {content}
                </a>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
