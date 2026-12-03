import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
    {
    client:{type: mongoose.Schema.Types.ObjectId, ref: "users"},
    title:{type: String, required: true},
    description:{type: String},
    budget:{type: Number},
    requiredSkills:{type: [String], default: []},
    status: {
        type: String,
        enum: ["Pending", "in progress", "completed"], 
        default: "Pending",
    },
    deadline:{type: String },
},
{ timestamps: true },
);

const projectModel = mongoose.model("project", projectSchema);

export default projectModel;