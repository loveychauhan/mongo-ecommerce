import jwt from "jsonwebtoken";

export default function AuthUser(req, res, next) {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : header;
  if (!token) return res.status(401).json({ success: false, message: "Login required" });
  try {
    const claims = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
    if (!claims.sub) throw new Error("Invalid token");
    req.user = { id: claims.sub };
    req.body ??= {};
    req.body.userId = claims.sub;
    next();
  } catch {
    return res.status(401).json({ success: false, message: "Invalid or expired session" });
  }
}
