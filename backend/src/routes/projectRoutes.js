import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
    createProject,
    updateProject,
    deleteProject,
    getAllProjects,
    getClientProjects
} from "../controllers/projectControllers.js";

const router = express.Router();

// Create Project
router.post("/",asyncHandler(authMiddleware), asyncHandler());

// Update project
router.put("/", asyncHandler(authMiddleware),asyncHandler());

// Delete Project
router.delete("/", asyncHandler(authMiddleware), asyncHandler());

// Get all the projects of a client
router.get(
    "/my-projects",
asyncHandler(authMiddleware),
asyncHandler(),
);

// Get all projects
router.get("/", asyncHandler(getAllProjects));
export default router;