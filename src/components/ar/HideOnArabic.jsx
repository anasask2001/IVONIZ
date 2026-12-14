"use client";

import { usePathname } from "next/navigation";
import { isArabicPath } from "@/lib/arabic";

/* Arabic pages have their own header and footer, and the popup and chat are
   English-only, so the sitewide English chrome is left out there. */
export default function HideOnArabic({ children }) {
  return isArabicPath(usePathname()) ? null : children;
}
