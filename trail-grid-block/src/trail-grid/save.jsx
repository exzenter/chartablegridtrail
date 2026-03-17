/**
 * WordPress dependencies
 */
import { useBlockProps, RichText } from "@wordpress/block-editor";

/**
 * Save component — renders static HTML with Interactivity API directives.
 * The view.js module handles all client-side interactivity.
 */
export default function Save({ attributes }) {
  const {
    cols,
    rows,
    theme,
    headingText,
    showHeading,
    charMode,
    gridChar,
    gridText,
    fontSize,
    transitionDuration,
    colorSaturation,
    colorLightness,
    showBackground,
  } = attributes;

  const charSource = charMode === "text" ? gridText : gridChar;
  const chars = [...(charSource || "+")];

  const blockProps = useBlockProps.save({
    "data-theme": theme !== "system" ? theme : undefined,
    "data-wp-interactive": "trail-grid/block",
    "data-wp-context": JSON.stringify({
      cols,
      rows,
      charMode,
      gridChar,
      gridText,
    }),
    style: {
      "--cols": cols,
      "--rows": rows,
      "--font-size": `${fontSize}px`,
      "--transition-duration": `${transitionDuration}s`,
      "--color-saturation": `${colorSaturation}%`,
      "--color-lightness": `${colorLightness}%`,
    },
  });

  // Pre-generate stable cell data for SSR (seeded via index for consistency)
  const cells = Array.from({ length: cols * rows }, (_, i) => {
    // Deterministic pseudo-random values based on index
    const seed = (i * 2654435761) >>> 0;
    const grade = (seed % 12) - 6;
    const opacity = ((seed % 100) / 100) * 0.2;
    const hue = seed % 30;
    return { id: i, grade, opacity, hue };
  });

  return (
    <div {...blockProps}>
      {showBackground && (
        <div className="trail-grid-block__bg" aria-hidden="true" />
      )}
      {showHeading && (
        <RichText.Content
          tagName="h2"
          className="trail-grid-block__heading fluid"
          value={headingText}
        />
      )}
      <div
        className="trail-grid-block__grid"
        data-wp-on--pointermove="actions.onPointerMove"
        data-wp-on--pointerleave="actions.onPointerLeave"
        style={{ "--cols": cols, "--rows": rows }}>
        {cells.map((cell) => (
          <div
            key={cell.id}
            style={{
              "--grade": cell.grade,
              "--opacity": cell.opacity,
              "--hue": cell.hue,
            }}>
            {chars[cell.id % chars.length]}
          </div>
        ))}
      </div>
    </div>
  );
}
