import { useState } from "react";
export default function ProjectCover({ src, tabletSrc, mobile = false }) {
  const [loadedSrc, setLoadedSrc] = useState("");
  return (
    <div
      className={
        (mobile ? "mobile-cover" : "project-cover") + (loadedSrc ? " loaded" : "")
      }
      style={{ backgroundImage: loadedSrc ? "url(" + loadedSrc + ")" : undefined }}
    >
      <picture hidden>
        {tabletSrc && <source media="(min-width: 768px) and (max-width: 1023px)" srcSet={tabletSrc} />}
        <img
          alt=""
          src={src}
          onLoad={({ currentTarget }) => setLoadedSrc(currentTarget.currentSrc)}
          ref={(image) => {
            if (image?.complete && image.naturalWidth) setLoadedSrc(image.currentSrc);
          }}
        />
      </picture>
    </div>
  );
}
