import Website from "../models/Website.model.js";
import generateFromAI from "../services/ai.service.js";
import archiver from "archiver";
import { PassThrough } from "stream";


export const generateWebsite = async (req, res) => {
  try {
    const { projectName, prompt } = req.body;

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const sanitizePages = (pages) =>
      pages.map((p) => ({
        name: p.name || "Page",
        html: p.html || "<h1>Page</h1>",
        css:
          p.css && p.css.trim() !== ""
            ? p.css
            : "body { font-family: Arial; padding: 20px; }",
      }));

    let pages = [
      { name: "Home", html: "<h1>Home</h1>", css: "body { padding:20px }" },
      { name: "About", html: "<h1>About</h1>", css: "body { padding:20px }" },
      { name: "Projects", html: "<h1>Projects</h1>", css: "body { padding:20px }" },
      { name: "Contact", html: "<h1>Contact</h1>", css: "body { padding:20px }" },
    ];

    try {
      const aiResult = await generateFromAI(prompt);
      if (aiResult?.pages?.length) {
        pages = sanitizePages(aiResult.pages);
      }
    } catch (err) {
      console.error("AI failed, fallback used");
    }

    const website = await Website.create({
      userId: req.user,
      projectName,
      prompt,
      pages,
    });

    res.status(201).json({ website });
  } catch (error) {
    console.error("Generate website error:", error);
    res.status(500).json({ message: "Website generation failed" });
  }
};



export const downloadWebsite = async (req, res) => {
  try {
    const website = await Website.findById(req.params.id);

    if (!website) {
      return res.status(404).json({ message: "Website not found" });
    }

    res.setHeader(
      "Content-Disposition",
      `attachment; filename=${website.projectName}.zip`
    );
    res.setHeader("Content-Type", "application/zip");

    const archive = archiver("zip");
    archive.pipe(res);

    website.pages.forEach((page) => {
      const html = `
<!DOCTYPE html>
<html>
<head>
  <title>${page.name}</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
${page.html}
</body>
</html>
      `;

      archive.append(html, { name: `${page.name}.html` });
    });

    const css = website.pages.map(p => p.css).join("\n");
    archive.append(css, { name: "style.css" });

    await archive.finalize();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Download failed" });
  }
};

export const getMyWebsites = async (req, res) => {
  try {
    const websites = await Website.find({ userId: req.user }).sort({
      createdAt: -1,
    });

    res.json(websites);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch websites" });
  }
};

