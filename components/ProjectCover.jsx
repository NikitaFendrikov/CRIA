import { useState } from "react";
export default function ProjectCover({ src, mobile = false }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div
      className={
        (mobile ? "mobile-cover" : "project-cover") + (loaded ? " loaded" : "")
      }
      style={{ backgroundImage: loaded ? "url(" + src + ")" : undefined }}
    >
      <img
        hidden
        alt=""
        src={src}
        onLoad={() => setLoaded(true)}
        ref={(image) => {
          if (image?.complete && image.naturalWidth) setLoaded(true);
        }}
      />
    </div>
  );
}
