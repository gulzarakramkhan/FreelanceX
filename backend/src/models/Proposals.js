import mongoose from "mongoose";

const proposalSchema = new mongoose.Schema(
    {
    project:{type: mongoose.Schema.Types.ObjectId, ref: "projects"},
    freelancer:{type: mongoose.Schema.Types.ObjectId, ref: "freelancers"},
    bidAmount:{type: Number},
    completeDays:{type: Number},
    status: {
        type: String,
        enum: ["Pending", "Accepted", "Rejected"],
        default: "Pending",
    },
    proposalText:{type: String},
},
{ timestamps: true },
);

const proposalModel = mongoose.model("proposal", proposalSchema);
export default proposalModel;