"use client";

import Image from "next/image";

type SmartImageProps = {
  src?: string;
  alt: string;
  className?: string;
  fill?: boolean;
  priority?: boolean;
  width?: number;
  height?: number;
};

function isNextSafe(src: string) {
  return src.startsWith("/") || src.includes("res.cloudinary.com") || src.includes("images.unsplash.com");
}

export function SmartImage({ src, alt, className, fill, priority, width = 1200, height = 800 }: SmartImageProps) {
  if (!src) return null;

  if (isNextSafe(src)) {
    return <Image src={src} alt={alt} fill={fill} priority={priority} width={fill ? undefined : width} height={fill ? undefined : height} className={className} />;
  }

  if (fill) {
    return <img src={src} alt={alt} className={`absolute inset-0 h-full w-full ${className || ""}`} />;
  }

  return <img src={src} alt={alt} width={width} height={height} className={className} />;
}

