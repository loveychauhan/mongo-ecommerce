const attempts = new Map();
const windowMs = 15 * 60 * 1000;
export default function LoginLimit(req, res, next) {
  const now = Date.now();
  for (const [key, item] of attempts) if (item.until <= now) attempts.delete(key);
  const key = req.ip;
  const item = attempts.get(key) || { count: 0, until: now + windowMs };
  if (item.count >= 30) {
    res.set("Retry-After", String(Math.ceil((item.until - now) / 1000)));
    return res.status(429).json({ success: false, message: "Too many attempts. Try again later." });
  }
  item.count++;
  attempts.set(key, item);
  next();
}
