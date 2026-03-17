/**
 * WordPress dependencies
 */
import {
  useBlockProps,
  InspectorControls,
  RichText,
} from "@wordpress/block-editor";
import {
  PanelBody,
  PanelRow,
  RangeControl,
  SelectControl,
  ToggleControl,
  TextControl,
  __experimentalNumberControl as NumberControl,
  __experimentalDivider as Divider,
  CardBody,
  Card,
} from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import { useMemo } from "@wordpress/element";

/**
 * Internal dependencies
 */
import "./editor.scss";

/**
 * Generates grid cells for the editor preview.
 *
 * @param {number} cols
 * @param {number} rows
 * @param {string} charSource - single char or multi-char text to cycle through
 * @return {Array} Array of cell objects with CSS custom properties.
 */
function generateCells(cols, rows, charSource) {
  const chars = [...(charSource || "+")];
  return Array.from({ length: cols * rows }, (_, i) => ({
    id: i,
    grade: Math.floor(Math.random() * 12 - 6),
    opacity: Math.min(Math.random(), 0.2),
    hue: Math.floor(Math.random() * 30),
    char: chars[i % chars.length],
  }));
}

export default function Edit({ attributes, setAttributes }) {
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

  const cells = useMemo(
    () => generateCells(cols, rows, charMode === "text" ? gridText : gridChar),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cols, rows, charMode, gridChar, gridText],
  );

  const blockProps = useBlockProps({
    "data-theme": theme !== "system" ? theme : undefined,
    className: `trail-grid-block theme-${theme}`,
    style: {
      "--cols": cols,
      "--rows": rows,
      "--font-size": `${fontSize}px`,
      "--transition-duration": `${transitionDuration}s`,
      "--color-saturation": `${colorSaturation}%`,
      "--color-lightness": `${colorLightness}%`,
    },
  });

  return (
    <>
      <InspectorControls>
        <PanelBody
          title={__("Grid Settings", "trail-grid-block")}
          initialOpen={true}>
          <RangeControl
            label={__("Columns", "trail-grid-block")}
            value={cols}
            onChange={(value) => setAttributes({ cols: value })}
            min={5}
            max={30}
            step={1}
            marks={[
              { value: 5, label: "5" },
              { value: 15, label: "15" },
              { value: 30, label: "30" },
            ]}
            withInputField
          />
          <RangeControl
            label={__("Rows", "trail-grid-block")}
            value={rows}
            onChange={(value) => setAttributes({ rows: value })}
            min={5}
            max={30}
            step={1}
            marks={[
              { value: 5, label: "5" },
              { value: 15, label: "15" },
              { value: 30, label: "30" },
            ]}
            withInputField
          />
          <PanelRow>
            <SelectControl
              label={__("Character Mode", "trail-grid-block")}
              value={charMode}
              options={[
                {
                  label: __("Single Character", "trail-grid-block"),
                  value: "single",
                },
                {
                  label: __("Text (cycling)", "trail-grid-block"),
                  value: "text",
                },
              ]}
              onChange={(value) => setAttributes({ charMode: value })}
              __nextHasNoMarginBottom
            />
          </PanelRow>
          {charMode === "single" && (
            <PanelRow>
              <TextControl
                label={__("Grid Character", "trail-grid-block")}
                value={gridChar}
                onChange={(value) =>
                  setAttributes({ gridChar: value.slice(0, 2) })
                }
                help={__(
                  "Single character displayed in each cell.",
                  "trail-grid-block",
                )}
                maxLength={2}
              />
            </PanelRow>
          )}
          {charMode === "text" && (
            <PanelRow>
              <TextControl
                label={__("Grid Text", "trail-grid-block")}
                value={gridText}
                onChange={(value) => setAttributes({ gridText: value })}
                help={__(
                  "Characters cycle through the grid cells.",
                  "trail-grid-block",
                )}
              />
            </PanelRow>
          )}
          <RangeControl
            label={__("Font Size (px)", "trail-grid-block")}
            value={fontSize}
            onChange={(value) => setAttributes({ fontSize: value })}
            min={12}
            max={64}
            step={2}
            withInputField
          />
        </PanelBody>

        <PanelBody
          title={__("Appearance", "trail-grid-block")}
          initialOpen={false}>
          <SelectControl
            label={__("Color Theme", "trail-grid-block")}
            value={theme}
            options={[
              {
                label: __("System", "trail-grid-block"),
                value: "system",
              },
              {
                label: __("Light", "trail-grid-block"),
                value: "light",
              },
              {
                label: __("Dark", "trail-grid-block"),
                value: "dark",
              },
            ]}
            onChange={(value) => setAttributes({ theme: value })}
            __nextHasNoMarginBottom
          />
          <Divider />
          <RangeControl
            label={__("Color Saturation (%)", "trail-grid-block")}
            value={colorSaturation}
            onChange={(value) => setAttributes({ colorSaturation: value })}
            min={0}
            max={100}
            step={5}
            withInputField
          />
          <RangeControl
            label={__("Color Lightness (%)", "trail-grid-block")}
            value={colorLightness}
            onChange={(value) => setAttributes({ colorLightness: value })}
            min={20}
            max={80}
            step={5}
            withInputField
          />
          <Divider />
          <ToggleControl
            label={__("Show Background Grid", "trail-grid-block")}
            checked={showBackground}
            onChange={(value) => setAttributes({ showBackground: value })}
            __nextHasNoMarginBottom
          />
        </PanelBody>

        <PanelBody
          title={__("Animation", "trail-grid-block")}
          initialOpen={false}>
          <RangeControl
            label={__("Transition Duration (s)", "trail-grid-block")}
            value={transitionDuration}
            onChange={(value) => setAttributes({ transitionDuration: value })}
            min={0.1}
            max={2}
            step={0.1}
            withInputField
          />
          <Card size="small" isBorderless>
            <CardBody>
              <p className="trail-grid-block__hint">
                {__(
                  "Cells animate on hover: they rotate, brighten and reveal their color.",
                  "trail-grid-block",
                )}
              </p>
            </CardBody>
          </Card>
        </PanelBody>

        <PanelBody
          title={__("Heading", "trail-grid-block")}
          initialOpen={false}>
          <ToggleControl
            label={__("Show Heading", "trail-grid-block")}
            checked={showHeading}
            onChange={(value) => setAttributes({ showHeading: value })}
            __nextHasNoMarginBottom
          />
        </PanelBody>
      </InspectorControls>

      <div {...blockProps}>
        {showBackground && (
          <div className="trail-grid-block__bg" aria-hidden="true" />
        )}
        {showHeading && (
          <RichText
            tagName="h2"
            className="trail-grid-block__heading fluid"
            value={headingText}
            onChange={(value) => setAttributes({ headingText: value })}
            placeholder={__("hey.", "trail-grid-block")}
            allowedFormats={[]}
          />
        )}
        <div
          className="trail-grid-block__grid"
          style={{
            "--cols": cols,
            "--rows": rows,
          }}>
          {cells.map((cell) => (
            <div
              key={cell.id}
              style={{
                "--grade": cell.grade,
                "--opacity": cell.opacity,
                "--hue": cell.hue,
              }}>
              {cell.char}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
