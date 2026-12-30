import { getAuth } from "firebase-admin/auth";
import { app } from "../config/firebase.js";
import User from "../models/user.model.js";

import jwt from "jsonwebtoken";
import redis from "../../../shared/redis/redis.js";
import mongoose from "mongoose";
import crypto from "crypto";

/* -------------------------------------------------------------------------- */
/* LOGIN                                                                      */
/* -------------------------------------------------------------------------- */

export const login = async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({
        message: "Firebase token missing",
      });
    }

    const decoded = await getAuth(app).verifyIdToken(token);

    let user = await User.findOne({
      firebaseUid: decoded.uid,
    });

    if (!user) {
      user = await User.create({
        firebaseUid: decoded.uid,
        name: decoded.name || "User",
        email: decoded.email,
        avatar: decoded.picture || "",
      });
    }

    /* ─── Create Redis Session ─────────────────────────────── */

    const sessionId = crypto.randomUUID();

    const sessionData = {
      userId: user._id.toString(),
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      plan: user.plan,
      credits: user.credits,
      totalCredits: user.totalCredits,
      planExpiresAt: user.planExpiresAt,
    };

    await redis.set(
      `user-session-${user._id}`,
      sessionId,
      "EX",
      7 * 24 * 60 * 60,
    );

    await redis.set(
      `session-${sessionId}`,
      JSON.stringify(sessionData),
      "EX",
      7 * 24 * 60 * 60,
    );

    /* ─── JWT ──────────────────────────────────────────────── */

    const jwtPayload = {
      userId: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      credits: user.credits,
      plan: user.plan,
    };

    const jwtToken = jwt.sign(
      jwtPayload,
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    res.cookie("token", jwtToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    /* ─── Response ─────────────────────────────────────────── */

    return res.status(200).json(user);
  } catch (error) {
    console.error("login error:", error);

    return res.status(500).json({
      message: `login error ${error.message}`,
    });
  }
};

/* -------------------------------------------------------------------------- */
/* LOGOUT                                                                     */
/* -------------------------------------------------------------------------- */

export const logout = async (req, res) => {
  try {
    // Get user ID from authenticated request
    const userId = req.user?.userId || req.user?._id;

    if (userId) {
      const sessionId = await redis.get(
        `user-session-${userId}`,
      );

      if (sessionId) {
        await redis.del(`session-${sessionId}`);
      }

      await redis.del(`user-session-${userId}`);
    }

    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(200).json({
      success:true,
      message: "Logout Successfully",
    });
  } catch (error) {
    console.error("logout error:", error);

    return res.status(500).json({
      message: `logout error ${error.message}`,
    });
  }
};



/* -------------------------------------------------------------------------- */
/* GET CURRENT USER                                                           */
/* -------------------------------------------------------------------------- */

export const getMe = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    const user = await User.findById(userId).select("-__v");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    /* ─── Plan Expiry Check ────────────────────────────────── */

    const planExpired = Boolean(
      user.planExpiresAt &&
      user.planExpiresAt < new Date() &&
      user.plan !== "free",
    );

    return res.status(200).json({
      _id: user._id,
      firebaseUid: user.firebaseUid,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      plan: user.plan,
      credits: user.credits,
      totalCredits: user.totalCredits,
      planActivatedAt: user.planActivatedAt,
      planExpiresAt: user.planExpiresAt,
      planExpired,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  } catch (error) {
    console.error("getMe error:", error);

    return res.status(500).json({
      message: `getMe error: ${error.message}`,
    });
  }
};