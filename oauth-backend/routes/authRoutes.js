// routes/authRoutes.js
import express from "express";
import passport from "passport";
import { generateToken } from "../controllers/authController.js";

const router = express.Router();

// Step 1: Redirect to Google
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Step 2: Callback
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    const token = generateToken(req.user);

    // res.json({
    //   message: "Login successful",
    //   token,
    //   user: req.user,
    // });

    // authRoutes.js (update callback)
    res.redirect(
    `http://localhost:5173/dashboard?token=${token}`
);
  }
);



export default router;