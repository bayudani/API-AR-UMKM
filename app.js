import createError from 'http-errors';
import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import { fileURLToPath } from 'url';
import 'dotenv/config';
import cors from 'cors';

import productsRouter from './routes/productRoutes.js';
import authRouter from './routes/authRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// === CORS GLOBAL (IZINKAN SEMUA) ===
app.use(cors({
    origin: true,            // Bolehin semua origin secara dinamis
    credentials: true,       // Bolehin cookie/auth
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS",
    allowedHeaders: "Content-Type, Authorization, X-Requested-With, Accept,ngrok-skip-browser-warning"
}));
app.options('*', cors()); 


// === MIDDLEWARE ===
app.use(logger('dev'));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: false, limit: "50mb" }));

app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.get("/", (req, res) => {
  res.json({ message: "Welcome to the AR UMKM API!" });
});

// === ROUTES ===
app.use('/api', productsRouter);
app.use('/api', authRouter);

// === ERROR HANDLING ===
app.use(function (err, req, res, next) {
  console.error("🔥 ERROR TERDETEKSI BUND:", err.message);
  console.error(err.stack);

  res.status(err.status || 500).json({
    status: "error",
    message: err.message,
    stack: req.app.get("env") === "development" ? err.stack : undefined,
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});

export default app;
