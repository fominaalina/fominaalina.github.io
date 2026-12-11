import type { ProjectImage } from "@/content/projects.ru";

/** Фото проекта в двух размерах: сайт статический, поэтому оптимизатор next/image недоступен. */
export function ProjectPicture({
  image,
  sizes,
  priority = false,
  className = "",
}: {
  image: ProjectImage;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <picture className="contents">
      <img
        src={`${image.src}.webp`}
        srcSet={`${image.src}-800.webp 800w, ${image.src}.webp ${image.width}w`}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
