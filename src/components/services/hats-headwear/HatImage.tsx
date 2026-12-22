"use client";

import type { ComponentProps } from "react";

export default function HatImage(props: ComponentProps<"img">) {
  return (
    <img
      {...props}
      onError={(event) => {
        const image = event.currentTarget;
        const fallback = "/services/placeholder.svg";
        if (!image.src.endsWith(fallback)) {
          image.src = fallback;
        }
      }}
    />
  );
}
