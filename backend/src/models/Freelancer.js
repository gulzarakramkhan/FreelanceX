import mongoose from 'mongoose';

const FreelancerSchema = new mongoose.Schema(
    {
    user: {type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true},
    bio: {type: String},
    skills: { type: [String], default: []},
    hourlyRate : {type: Number},
    experience : { type: String},
    projects: {type: [{ link: String, details: String}], default : []},
    profilePic: String,
    resume: String,
},
 { timestamps : true },
);

const freelancerModel = mongoose.model("freelancer",FreelancerSchema);
export default freelancerModel;
