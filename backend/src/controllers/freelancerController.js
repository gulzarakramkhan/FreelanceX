import freelancerModel from "../models/Freelancer";
import userModel from "../models/User";

async function activeFreelancer(req, res) {
    const { userId, bio, skills, hourlyRate, experience, projects } = req.body;
    const { profilePic, resume } = req.files;
    constnewFreelancer = new freelancerModel({
        user: userId,
        bio,
        skills,
        hourlyRate,
        experience,
        projects,
        profilePic,
        resume,
    });

   const newFreelancer = await newFreelancer.save();
   await userModel.findByIdAndUpdate(userId, { role: "freelancer" });
   return res.send({
    success: true,
    message: "Freelancer Account created successfully",
    data: newFreelancerData,
   });

}

async function getFreelancerProfile(req, res) {
    const freelancerId = req.params.id;
    const freelancerData = await freelancerModel.findById(freelancerId).populate("user");
    return res.send({
        success: true,
        message: "Freelancer profile retrieved successfully",
        data: freelancerData,
    });
}

export { activeFreelancer, getFreelancerProfile };