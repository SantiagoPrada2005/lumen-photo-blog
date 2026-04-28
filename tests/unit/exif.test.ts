import { describe, it, expect } from "vitest";
import { formatExifLabel, formatExifValue, normalizeExif } from "@/lib/exif";

describe("formatExifLabel", () => {
  it("returns human-readable label for known keys", () => {
    expect(formatExifLabel("camera")).toBe("Camera");
    expect(formatExifLabel("aperture")).toBe("Aperture");
    expect(formatExifLabel("focal")).toBe("Focal Length");
  });

  it("returns the key itself for unknown keys", () => {
    expect(formatExifLabel("foo")).toBe("foo");
  });
});

describe("formatExifValue", () => {
  it("formats aperture values", () => {
    expect(formatExifValue("aperture", "2.8")).toBe("f/2.8");
    expect(formatExifValue("aperture", "f/5.6")).toBe("f/5.6");
  });

  it("formats shutter values", () => {
    expect(formatExifValue("shutter", "1/250")).toBe("1/250");
    expect(formatExifValue("shutter", "2")).toBe("2s");
  });

  it("formats ISO values", () => {
    expect(formatExifValue("iso", "400")).toBe("ISO 400");
  });

  it("formats focal length values", () => {
    expect(formatExifValue("focal", "85")).toBe("85mm");
    expect(formatExifValue("focal", "24mm")).toBe("24mm");
  });

  it("passes through unknown keys unchanged", () => {
    expect(formatExifValue("unknown", "42")).toBe("42");
  });
});

describe("normalizeExif", () => {
  it("normalizes all EXIF fields", () => {
    const result = normalizeExif({
      camera: "Sony A7IV",
      aperture: "2.8",
      iso: "400",
      focal: "85",
    });
    expect(result).toEqual({
      Camera: "Sony A7IV",
      Aperture: "f/2.8",
      ISO: "ISO 400",
      "Focal Length": "85mm",
    });
  });

  it("handles empty object", () => {
    expect(normalizeExif({})).toEqual({});
  });
});
