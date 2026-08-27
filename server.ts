import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // 1. Technical SEO: robots.txt Route
  app.get("/robots.txt", (req, res) => {
    const robotsPath = path.join(process.cwd(), "public", "robots.txt");
    if (fs.existsSync(robotsPath)) {
      res.type("text/plain");
      return res.sendFile(robotsPath);
    }
    res.type("text/plain").send(
      `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${req.protocol}://${req.get("host")}/sitemap.xml\n`
    );
  });

  // 2. Technical SEO: Dynamic sitemap.xml Route
  app.get("/sitemap.xml", (req, res) => {
    const sitemapPath = path.join(process.cwd(), "public", "sitemap.xml");
    if (fs.existsSync(sitemapPath)) {
      res.type("application/xml");
      return res.sendFile(sitemapPath);
    }
    res.type("application/xml").send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${req.protocol}://${req.get("host")}/</loc>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>`
    );
  });

  // 3. API Health Check & Metadata
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      service: "DesiSerials Full-Stack Node/Express"
    });
  });

  // 4. API SEO Metadata Route
  app.get("/api/seo/metadata", (req, res) => {
    const host = req.get("host") || "desiserials.ru";
    const protocol = req.protocol || "https";
    res.json({
      siteName: "DesiSerials",
      siteUrl: `${protocol}://${host}`,
      defaultTitle: "DesiSerials - HD Indian TV Serials & Written Updates",
      defaultDescription: "Watch full episodes and written updates of popular Indian TV shows from Star Plus, Colors TV, Zee TV, Sony TV, SAB TV, and Web Series in HD.",
      sitemapUrl: `${protocol}://${host}/sitemap.xml`,
      robotsUrl: `${protocol}://${host}/robots.txt`
    });
  });

  // 5. Vite Middleware Setup (Development vs Production)
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`DesiSerials server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
