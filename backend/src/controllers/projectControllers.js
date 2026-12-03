import projectModel from "../models/Projects.js";

async function createProject(req, res) {
    const {title, description, budget, requiredSkills,deadline } =
    req.body;

    const {userId } = req.user;
    const newProject = new projectModel({
        client: userId,
        title,
        description,
        deadline,
        budget,
        requiredSkills,
    });

    const newProjectData = await newProject.save();
    return res.send({
        success: true,
        message: "Project created successfully",
        data: newProjectData,
    });
}
async function updateProject(req, res) {
    const { title, description, budget, requiredSkills, projectId, deadline } = 
req.body;

    const updatedProject = await projectModel.findByIdAndUpdate(projectId, {
        title,
        description,
        budget,
        requiredSkills,
        deadline,
    });

    return res.send({
        success: true,
        message: "Project updated successfully",
        data: updatedProject,
    });
}
async function deleteProject(req, res) {
    const { projectId } = req.body;
    await projectModel.findByIdAndDelete(projectId);
    return res.send({
        success: true,
        message: "Project deleted successfully",
    });
}

async function getClientProjects(req, res) {
    const { userId } = req.user;
    const clientProjects = await projectModel.find({ client: userId });
    return res.send({
        success: true,
        message: "Client projects retrieved successfully",
        data: clientProjects,
    });
}
async function getAllProjects(req, res) {
    const allProjects = await projectModel.find();
    return res.send({
        success: true,
        message: "All projects retrieved successfully",
        data: allProjects,
    });
}

export {
    createProject,
    updateProject,
    deleteProject,
    getAllProjects,
    getClientProjects
};