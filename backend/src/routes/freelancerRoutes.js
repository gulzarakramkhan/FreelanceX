import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import asyncHandler from "express-async-handler";
import {
    activeFreelancer,
    getFreelancerProfile,
} from "../controllers/freelancerController.js";

import upload from "../config/upload.js";

const router = express.Router();

router.post(
    "/active", 
    asyncHandler(authMiddleware),
    upload.fields([
        {name: "profilePic", maxCount: 1},
        {name : "resume", maxCount: 1},
    ]),
    asyncHandler(activeFreelancer),
);
router.get("/:id", asyncHandler(getFreelancerProfile));

export default router;
