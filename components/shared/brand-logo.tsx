import Image from "next/image";
import logo from "@/public/Cubo geométrico en líneas negras.png";

interface BrandLogoProps {
  alt?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function BrandLogo({
  alt = "",
  className = "h-9 w-auto",
  priority = false,
  sizes = "48px",
}: BrandLogoProps) {
  return (
    <Image
      src={logo}
      alt={alt}
      priority={priority}
      sizes={sizes}
      className={className}
    />
  );
}
