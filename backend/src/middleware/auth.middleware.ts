import jwt from "jsonwebtoken";

interface JwtPayLoad {
  userId: number;
}

export const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token" });

  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET missing");

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    ) as unknown as JwtPayLoad;
    req.user = { userId: decoded.userId };
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};
