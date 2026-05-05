const API_KEY = process.env.ADMIN_API_KEY || "edu-admin-secret-2024";

const adminAuth = (req, res, next) => {
  const key = req.headers["x-api-key"];
  if (!key)      return res.status(401).json({ error: "Clé API manquante (header x-api-key)." });
  if (key !== API_KEY) return res.status(403).json({ error: "Clé API invalide." });
  next();
};
module.exports = adminAuth;