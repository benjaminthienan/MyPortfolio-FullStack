import express from "express";
import userCtrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

// CREATE USER (signup)
router.post("/api/users", userCtrl.create);

// LIST ALL USERS (protected)
router.get("/api/users", authCtrl.requireSignin, userCtrl.list);

// CRUD on individual users
router.get("/api/users/:userId", authCtrl.requireSignin, userCtrl.read);
router.put("/api/users/:userId", authCtrl.requireSignin, userCtrl.update);
router.delete("/api/users/:userId", authCtrl.requireSignin, userCtrl.remove);

// DELETE ALL (optional, protected)
router.delete("/api/users", authCtrl.requireSignin, userCtrl.removeAll);

// param middleware
router.param("userId", userCtrl.userByID);

export default router;
