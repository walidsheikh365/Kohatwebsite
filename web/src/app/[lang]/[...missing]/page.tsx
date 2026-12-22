import { notFound } from "next/navigation";

// This route only exists to render the localized 404, so it never has an instant shell to validate.
export const instant = false;

/** Unknown URLs under a locale render that locale's 404 page inside the site layout. */
export default function Missing() {
  notFound();
}
