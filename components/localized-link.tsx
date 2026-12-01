"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { defaultLocale, isLocale, switchLocalePath } from "../lib/locales";
import type { ComponentProps } from "react";

/** Keep local page links in the current language. */
export default function LocalizedLink({ href, ...props }: ComponentProps<typeof Link>) {
  const pathname = usePathname();
  const segment = pathname.split("/")[1];
  const locale = isLocale(segment) ? segment : defaultLocale;
  const target = typeof href === "string" && href.startsWith("/") && !href.startsWith("//")
    ? switchLocalePath(href, locale)
    : href;
  return <Link href={target} {...props} />;
}
