import Image from "next/image";
import type { ComponentProps } from "react";

import type { StudentPortrait } from "@/data/students";
import { cn } from "@/lib/utils";

type StudentPhotoProps = Pick<ComponentProps<typeof Image>, "sizes" | "loading" | "fetchPriority"> & {
  portrait: StudentPortrait;
  className?: string;
};

/**
 * Student portrait filling its (relative, overflow-hidden) parent — Figma `Stories / Photo / <NAME>`
 * (2189:2499 … 2291:667), cover-cropped to the frame. The CMS photo is shown as uploaded: no hidden crop settings.
 */
export function StudentPhoto({ portrait, className, sizes, ...imageProps }: StudentPhotoProps) {
  return (
    <Image
      src={portrait.src}
      alt={portrait.alt}
      fill
      sizes={sizes}
      className={cn("object-cover", className)}
      {...imageProps}
    />
  );
}
