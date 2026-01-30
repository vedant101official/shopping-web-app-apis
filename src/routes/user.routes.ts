import { Router } from "express";
import { getAllUsers, addUser, removeUser } from "../controllers/user.controller.js";

const router = Router();

router.get("/", getAllUsers);
router.post("/", addUser);
router.delete("/:id", removeUser);

export default router;