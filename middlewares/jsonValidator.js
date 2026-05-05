const jsonValidator = (req, res, next) => {
  if (!["POST", "PUT", "PATCH"].includes(req.method)) return next();
  const ct = req.headers["content-type"] || "";
  if (!ct.includes("application/json"))
    return res.status(415).json({ error: "Content-Type invalide. Utilisez application/json." });
  next();
};
module.exports = jsonValidator;