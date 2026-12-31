
import jwt from "jsonwebtoken";
import redis from "../../shared/redis/redis.js";

const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: No token provided",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const userId = decoded.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Invalid user",
      });
    }

    const sessionId = await redis.get(`user-session-${userId}`);

    if (!sessionId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Session expired",
      });
    }

    const sessionData = await redis.get(`session-${sessionId}`);

    if (!sessionData) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Session expired",
      });
    }

    const session = JSON.parse(sessionData);

    if (String(session.userId) !== String(userId)) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Invalid session",
      });
    }

    // Attach verified MongoDB user ID
    req.user = {
      ...session,
      userId: String(userId),
    };

    next();
  } catch (error) {
    if (
      error.name === "TokenExpiredError" ||
      error.name === "JsonWebTokenError"
    ) {
      return res.status(401).json({
        success: false,
        message:
          error.name === "TokenExpiredError"
            ? "Unauthorized: Token has expired"
            : "Unauthorized: Invalid token",
      });
    }

    console.error("Protect error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export default protect;
