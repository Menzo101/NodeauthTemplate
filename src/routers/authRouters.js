import express from "express";

import {
  registerUser,
  loginUser,
  logoutUser,
  allusers
} from "../controllers/authcontroller.js";

import {
  authMiddleware,
} from "../middlewares/authorization.js";

const router = express.Router();

// PUBLIC ROUTES
router.post("/register", registerUser);
router.get("/users", authMiddleware, allusers)

router.post("/login", loginUser);

router.post("/logout", logoutUser);











// router.get("/user", authMiddleware, (req, res) => {
//   res.status(200).json({
//     message: "Welcome user",
//   });
// });
// router.get("/admin", authMiddleware, roleMiddleware("admin"), (req, res) => {
//   res.status(200).json({
//     message: "Welcome admin",
//   });
// });

// router.get("/users", authMiddleware, roleMiddleware("admin"), (req, res) => {
//   res.status(200).json({
//     message: "All users data (admin only)",
//   });
// });

export default router;
