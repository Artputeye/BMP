import express from "express";
import morgan from "morgan";
import { readdirSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

// __dirname replacement for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(morgan("dev"));          // Logger
app.use(express.json());         // Parse JSON body
app.use(express.urlencoded({ extended: true })); // Parse form data

// Dynamically load routes
const routeFiles = readdirSync(path.join(__dirname, "routes"))
  .filter((file) => file.endsWith(".js"));

for (const file of routeFiles) {
  const route = await import(`./routes/${file}`);
  app.use("/api", route.default); // 👈 ใช้ /api เป็น base เดียว
  console.log(`✅ Loaded route from ${file}`);
}

////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////

// Root route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to API server 🚀" });
});


// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({ error: "Route not found" });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({ error: "Internal Server Error" });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
