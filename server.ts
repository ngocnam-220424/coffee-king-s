import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import os from "os";

dotenv.config();

const DATA_FILE = path.join(process.cwd(), "data.json");

// Initial data structure
const INITIAL_DATA = {
  tables: Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    status: 'Empty',
    currentOrder: []
  })),
  history: [],
  menu: null // Will be populated from constants if empty
};

function getLanIp() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]!) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    return INITIAL_DATA;
  }
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  } catch (e) {
    return INITIAL_DATA;
  }
}

function writeData(data: any) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // API Routes
  app.get("/api/data", (req, res) => {
    res.json(readData());
  });

  app.post("/api/data", (req, res) => {
    writeData(req.body);
    res.json({ status: "ok" });
  });

  app.get("/api/config", (req, res) => {
    res.json({
      lanIp: getLanIp(),
      port: PORT,
      publicUrl: process.env.APP_URL || null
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
