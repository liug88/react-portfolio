// Eagerly map whatever logo files exist in src/assets/logos. Any of these
// formats resolve to a URL string; missing keys simply fall back to a monogram,
// so the design is complete with zero, some, or all logos present.
const logoModules = import.meta.glob("../assets/logos/*.{png,svg,jpg,jpeg,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

// Normalize to a { basename: url } lookup, e.g. { plancake: "/assets/…" }.
const LOGOS = Object.fromEntries(
  Object.entries(logoModules).map(([path, url]) => {
    const base = path.split("/").pop().replace(/\.\w+$/, "");
    return [base, url];
  })
);

const initialsOf = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

/**
 * A company/project mark that prefers a real logo and degrades to a designed
 * monogram (initials in the pixel face on a surface tile). Never a broken image.
 *
 * @param {{ logo?: string, name: string, size?: number }} props
 */
const BrandMark = ({ logo, name, size = 44 }) => {
  const src = logo ? LOGOS[logo] : undefined;

  if (src) {
    return (
      <span
        className="flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-bg-elevated"
        style={{ width: size, height: size }}
      >
        <img src={src} alt={`${name} logo`} className="h-full w-full object-contain p-1.5" loading="lazy" />
      </span>
    );
  }

  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-xl border border-line bg-surface font-pixel text-blue-powder"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.3) }}
      aria-label={`${name} logo`}
      role="img"
    >
      {initialsOf(name)}
    </span>
  );
};

export default BrandMark;
