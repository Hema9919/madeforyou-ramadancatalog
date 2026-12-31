import { SITE } from "../data/site";

export default function Logo({ className, alt = "" }) {
  return (
    <img
      src={SITE.logo}
      alt={alt}
      className={className}
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = "/images/logo-fallback.png";
      }}
    />
  );
}
