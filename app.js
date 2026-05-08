const express = require("express");
const app     = express();

// ── 1. LOGGER ────────────────────────────────────────────────────
// En 1er : logue TOUTES les requêtes, même celles bloquées ensuite
const logger = require("./middlewares/logger");
app.use(logger);

// ── 2. PARSING JSON ──────────────────────────────────────────────
// Avant rateLimiter et jsonValidator : req.body doit être lisible
app.use(express.json());

// ── 3. RATE LIMITER ──────────────────────────────────────────────
// Bloque les POST excessifs AVANT d'exécuter la logique métier
const rateLimiter = require("./middlewares/rateLimiter");
app.use(rateLimiter);

// ── 4. VALIDATION JSON ───────────────────────────────────────────
// Vérifie que le Content-Type est application/json sur POST/PUT
const jsonValidator = require("./middlewares/jsonValidator");
app.use(jsonValidator);

// ── 5. ROUTES PUBLIQUES ──────────────────────────────────────────
const studentsRouter = require("./routes/students");
app.use("/api/students", studentsRouter);

// ── 6. ROUTES ADMIN (protégées par clé API) ──────────────────────
// adminAuth branché UNIQUEMENT sur ce préfixe
const adminAuth = require("./middlewares/adminAuth");
app.use("/admin/api/students", adminAuth, studentsRouter);

// ── 7. 404 ───────────────────────────────────────────────────────
// Après toutes les routes : capte ce qu'aucune route n'a matché
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.url} introuvable.` });
});

// ── 8. ERROR HANDLER ─────────────────────────────────────────────
// TOUJOURS en dernier — TOUJOURS 4 paramètres (err, req, res, next)
const errorHandler = require("./middlewares/errorHandler");
app.use(errorHandler);

module.exports = app;