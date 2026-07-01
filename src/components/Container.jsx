import React from "react";
import { cn } from "./cn.js";

/**
 * Container — the single horizontal measure for the whole site.
 * Editorial reading widths are handled per-section; this just holds the gutter
 * and the 1200px max so everything lines up down the page.
 */
export function Container({ as: Tag = "div", className, children, ...props }) {
  return (
    <Tag
      className={cn("mx-auto w-full max-w-container px-3 md:px-6", className)}
      {...props}
    >
      {children}
    </Tag>
  );
}

export default Container;
