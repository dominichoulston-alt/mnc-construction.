"use client";

import { useState } from "react";
import Image from "next/image";
import { ImagePlaceholder } from "./ImagePlaceholder";

interface ProjectImageProps {
  src:        string;
  alt:        string;
  className?: string;
  priority?:  boolean;
  sizes?:     string;
}

// Wraps next/image with a graceful placeholder fallback
export function ProjectImage({
  src,
  alt,
  className = "",
  priority  = false,
  sizes     = "(max-width: 768px) 100vw, 50vw",
}: ProjectImageProps) {
  const [error, setError] = useState(false);
  const filename = src.split("/").pop() ?? src;

  if (error) {
    return <ImagePlaceholder filename={`/public${src}`} label={alt.split("—")[0]?.trim()} className={`absolute inset-0 ${className}`} />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={`object-cover ${className}`}
      onError={() => setError(true)}
    />
  );
}
