import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { loadGoogleFont } from "@/lib/google-font";
import { site } from "@/lib/site";

export const alt = `${site.name} — Informatics Engineering student at Universitas Padjadjaran`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The page's palette, written out: the renderer has no CSS variables.
const ink = "#000000";
const paper = "#e9e0cc";
const fire = "#d13a1e";

const affiliation = "Informatics Engineering, Universitas Padjadjaran";
const handle = "github.com/MFDOOMs";

/** The dot map as a data URI, with one of its two plates in the given color. */
async function mapPlate(layer: "ink" | "fire", color: string) {
  const svg = await readFile(
    join(process.cwd(), "public/indonesia.svg"),
    "utf8",
  );
  const other = layer === "ink" ? "fire" : "ink";
  const plate = svg
    .replace(new RegExp(`<g id="${other}".*?</g>`), "")
    .replace("currentColor", color)
    .replace("<svg ", '<svg width="1200" height="449" ');
  return `data:image/svg+xml;base64,${Buffer.from(plate).toString("base64")}`;
}

/**
 * The link preview for social networks and messaging apps: the hero's name
 * over its map, so a shared link looks like the site it opens.
 *
 * Generated once at build time. Every line is a fact already on the page.
 */
export default async function OpengraphImage() {
  const name = site.name.toUpperCase();
  // The renderer draws any text without an explicit family in the first font
  // listed, and falls back per glyph when a font lacks one. So Archivo leads,
  // and Anton is requested with every character in the image: if Archivo fails
  // to load, the footer is set wholly in Anton rather than in a mix of faces.
  const [archivo, anton, inkMap, fireMap] = await Promise.all([
    loadGoogleFont("Archivo", affiliation + handle),
    loadGoogleFont("Anton", name + affiliation + handle),
    mapPlate("ink", "#8d8778"),
    mapPlate("fire", fire),
  ]);

  const fonts = [
    archivo && { name: "Archivo", data: archivo, weight: 400 as const },
    anton && { name: "Anton", data: anton, weight: 400 as const },
  ]
    .filter((font) => font !== null)
    .map((font) => ({ ...font, style: "normal" as const }));

  const plateStyle = { position: "absolute", top: 40, left: 0 } as const;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        position: "relative",
        backgroundColor: paper,
        color: ink,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src={inkMap} width={1200} height={449} style={plateStyle} />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "0 48px 20px",
          fontFamily: "Anton",
          fontSize: 176,
          lineHeight: 0.98,
          letterSpacing: -3,
        }}
      >
        {name.split(" ").map((word) => (
          <div key={word} style={{ display: "flex" }}>
            {word}
          </div>
        ))}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src={fireMap} width={1200} height={449} style={plateStyle} />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "16px 48px",
          backgroundColor: ink,
          color: paper,
          fontFamily: "Archivo",
          fontSize: 26,
        }}
      >
        <div style={{ display: "flex" }}>{affiliation}</div>
        <div style={{ display: "flex" }}>{handle}</div>
      </div>
    </div>,
    { ...size, fonts: fonts.length > 0 ? fonts : undefined },
  );
}
