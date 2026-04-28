const EXIF_LABELS: Record<string, string> = {
  camera: "Camera",
  lens: "Lens",
  aperture: "Aperture",
  shutter: "Shutter",
  iso: "ISO",
  focal: "Focal Length",
};

const EXIF_VALUE_FORMATTERS: Record<string, (v: string) => string> = {
  aperture: (v) => (v.startsWith("f/") ? v : `f/${v}`),
  shutter: (v) => (v.includes("/") ? v : `${v}s`),
  iso: (v) => `ISO ${v}`,
  focal: (v) => (v.endsWith("mm") ? v : `${v}mm`),
};

export function formatExifLabel(key: string): string {
  return EXIF_LABELS[key] || key;
}

export function formatExifValue(key: string, value: string): string {
  const fmt = EXIF_VALUE_FORMATTERS[key];
  return fmt ? fmt(value) : value;
}

export function normalizeExif(exif: Record<string, string>): Record<string, string> {
  const normalized: Record<string, string> = {};
  for (const [key, value] of Object.entries(exif)) {
    normalized[formatExifLabel(key)] = formatExifValue(key, value);
  }
  return normalized;
}
