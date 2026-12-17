"use client";

import ObrasCatalogue from "./ObrasCatalogue";

/** Preview on the home page (limited works + link to full catalogue) */
export default function Obras() {
  return <ObrasCatalogue limit={6} />;
}
