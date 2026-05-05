const errorHandler = (err, req, res, next) => {
  if (err.type === "entity.parse.failed")
    return res.status(400).json({ error: "JSON malformé dans le body." });

  console.error(`[ERROR] ${err.stack}`);
  res.status(err.status || 500).json({ error: err.message || "Erreur interne du serveur." });
};
module.exports = errorHandler;