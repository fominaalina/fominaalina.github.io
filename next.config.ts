import type { NextConfig } from "next";

/**
 * Этап 1 (GitHub Pages): статический экспорт.
 * Репозиторий называется fominaalina.github.io и подключён домен fominaalina.com,
 * поэтому basePath не нужен.
 *
 * Этап 2 (Oracle): убрать `output: "export"` и `images.unoptimized`.
 * Тогда же можно включить `cacheComponents: true` и `partialPrefetching: true`:
 * в режиме экспорта они не работают (сборка падает с «PPR cannot be enabled in export mode»).
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
