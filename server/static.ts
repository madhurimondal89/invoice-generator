import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { injectSeo } from "./seo";

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

export function serveStatic(app: Express) {
  const distPath = path.resolve(import.meta.dirname, "public");

  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  // Serve static assets with smart cache headers (index: false so "/" always runs through injectSeo)
  app.use(
    express.static(distPath, {
      index: false,
      maxAge: "1d",
      setHeaders(res, filePath) {
        // Long-term immutable caching for Vite build chunks in /assets
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        }
      },
    }),
  );

  // Serve HTML with per-route SEO metadata & proper HTTP status (200 / 404)
  let cachedIndexHtml: string | null = null;

  app.use("*", async (req, res, next) => {
    if (req.originalUrl.startsWith("/api")) {
      return next();
    }

    try {
      if (!cachedIndexHtml) {
        cachedIndexHtml = await fs.promises.readFile(
          path.resolve(distPath, "index.html"),
          "utf-8",
        );
      }

      const { html: injectedHtml, status } = injectSeo(cachedIndexHtml, req.originalUrl);
      res
        .status(status)
        .set({
          "Content-Type": "text/html",
          "Cache-Control": "no-cache, no-store, must-revalidate",
        })
        .end(injectedHtml);
    } catch (e) {
      next(e);
    }
  });
}
