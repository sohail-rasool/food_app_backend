import { Router } from "express";
import {
  authUser,
  deleteUser,
  getUser,
  getUsers,
  logoutUser,
  registerUser,
  updateUser,
  updateUserProfile,
  userProfile,
} from "../controllers/user.js";
import { isAdmin, protect } from "../middleware/middleware.js";

const router = Router();

router.post("/login", authUser);
router.route("/").post(registerUser).get(protect, isAdmin, getUsers);

router.post("/logout", logoutUser);
router
  .route("/profile")
  .get(protect, userProfile)
  .put(protect, updateUserProfile);

router
  .route("/:id")
  .delete(protect, isAdmin, deleteUser)
  .get(protect, isAdmin, getUser)
  .put(protect, isAdmin, updateUser);

export default router;
