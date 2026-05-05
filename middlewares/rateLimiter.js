const store  = new Map();
const LIMIT  = 10;
const WINDOW = 60 * 1000;

const rateLimiter = (req, res, next) => {
  if (req.method !== "POST") return next();

  const ip  = req.ip;
  const now = Date.now();
  let entry = store.get(ip);

  if (!entry || now > entry.resetAt) {
    entry = { count: 0, resetAt: now + WINDOW };
    store.set(ip, entry);
  }

  if (entry.count >= LIMIT) {
    const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
    res.setHeader("Retry-After", retryAfter);
    return res.status(429).json({ error: `Limite atteinte. Réessayez dans ${retryAfter}s.` });
  }

  entry.count++;
  next();
};
module.exports = rateLimiter;