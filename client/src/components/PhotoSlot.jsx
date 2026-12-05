import { useState } from "react";

export default function PhotoSlot({
  src,
  alt,
  badge = "Photo Slot",
  title,
  hint,
  ratio = "4x3",
  variant = "light",
  logo = false,
  className = ""
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const classes = [
    "photo-slot",
    variant === "light" ? "photo-slot--light" : "",
    logo ? "photo-slot--logo" : "",
    `photo-slot--ratio-${ratio}`,
    className
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {!failed && (
        <img
          src={src}
          alt={alt || title || "Photo"}
          style={{ display: loaded ? "block" : "none" }}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
      <div className="photo-slot__placeholder">
        {!logo && (
          <div className="photo-slot__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <circle cx="8.5" cy="9.5" r="1.5" />
              <path d="M21 15l-5-5L5 20" />
            </svg>
          </div>
        )}
        <span className="photo-slot__badge">{badge}</span>
        {title && <div className="photo-slot__title">{title}</div>}
        {hint && <div className="photo-slot__hint">{hint}</div>}
        <code className="photo-slot__file">{src.replace(/^\//, "")}</code>
      </div>
    </div>
  );
}
