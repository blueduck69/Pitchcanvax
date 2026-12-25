import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Board Generation (Mock/Placeholder)
  // Note: In this environment, Gemini AI is called from the frontend for optimal performance and security.
  app.post("/api/generate", (req, res) => {
    const { templateType, startupIdea } = req.body;
    
    if (!templateType || !startupIdea) {
      return res.status(400).json({ error: "Missing templateType or startupIdea" });
    }

    // This is a placeholder. The actual generation happens in the frontend service
    // to comply with environment-specific Gemini API guidelines.
    res.json({ 
      message: "API Route Ready", 
      status: "Use frontend aiService for Gemini generation" 
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
