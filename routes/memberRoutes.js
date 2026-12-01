
import express from "express";
import { addMember, getAllMembers } from "../controllers/memberController.js";

const router = express.Router();

router.post("/", addMember);
router.get("/", getAllMembers);

export default router;
