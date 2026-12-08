import Head from "next/head";
import { useEffect } from "react";
import { gsap } from "gsap";

export default function PageFrame({
  title,
  description,
  canonical,
  stylesheet,
  shareImage,
  navigationBoundary,
  children,
}) {
  useEffect(() => {
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    const curtain = document.querySelector(".page-curtain");
    const release = () => {
      curtain?.classList.add("hide-preloader");
      document.body.style.overflow = "";
    };
    document.body.style.overflow = "hidden";
    let delay;
    const loaded = () => {
      delay = setTimeout(release, 500);
    };
    if (document.readyState === "complete") loaded();
    else window.addEventListener("load", loaded, options);
    const fallback = setTimeout(release, 3000);

    for (const image of document.querySelectorAll(
      ".fade-image, .desktop-layout img, .mobile-layout img",
    )) {
      const parent = image.parentElement;
      if (image.closest(".desktop-layout, .mobile-layout")) {
        image.classList.add("lazy-fade");
        parent.classList.add("image-placeholder");
      }
      const reveal = () => {
        image.classList.add("loaded");
        parent.classList.remove("image-placeholder");
      };
      image.addEventListener("load", reveal, options);
      image.addEventListener(
        "error",
        () => parent.classList.remove("image-placeholder"),
        options,
      );
      if (image.complete && image.naturalWidth) reveal();
    }

    const light = document.getElementById("light-navigation");
    const dark = document.getElementById("dark-navigation");
    const boundary = document.getElementById(navigationBoundary ?? "section-spacing");
    let darkVisible;
    const updateNavigation = () => {
      const next = boundary.getBoundingClientRect().top <= 0;
      if (next === darkVisible) return;
      darkVisible = next;
      if (!light) {
        dark.dataset.pastHero = String(next);
        return;
      }
      light.inert = next;
      dark.inert = !next;
      gsap.to(light, {
        opacity: next ? 0 : 1,
        pointerEvents: next ? "none" : "auto",
        duration: 0.4,
        ease: "power2.out",
        overwrite: true,
      });
      gsap.to(dark, {
        opacity: next ? 1 : 0,
        pointerEvents: next ? "auto" : "none",
        duration: 0.4,
        ease: "power2.out",
        overwrite: true,
      });
    };
    if (dark && boundary && (light || navigationBoundary)) {
      updateNavigation();
      window.addEventListener("resize", updateNavigation, options);
      window.addEventListener("scroll", updateNavigation, {
        ...options,
        passive: true,
      });
    }
    return () => {
      listeners.abort();
      clearTimeout(delay);
      clearTimeout(fallback);
      document.body.style.overflow = "";
    };
  }, [stylesheet, navigationBoundary]);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content={new URL(shareImage, canonical).href}
        />
        <meta name="description" content={description} />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <link rel="canonical" href={canonical} />
        <link key="favicon-light" rel="icon" type="image/svg+xml" media="(prefers-color-scheme: light)" href="/favicon_white-theme.svg" />
        <link key="favicon-dark" rel="icon" type="image/svg+xml" media="(prefers-color-scheme: dark)" href="/favicon_dark-theme.svg" />
        <link rel="stylesheet" href={"/styles/" + stylesheet + ".css"} />
      </Head>
      <div data-page={stylesheet}>{children}</div>
    </>
  );
}
