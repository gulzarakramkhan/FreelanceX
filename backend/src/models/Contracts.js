import mongoose from 'mongoose';

const contractSchema = new mongoose.Schema(
    {
    freelancer: { type: mongoose.Schema.Types.ObjectId, ref: 'freelancers' },
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'users' },
    proposal: { type: mongoose.Schema.Types.ObjectId, ref: 'proposals' },
    agreedAmount: { type: Number },
    status: {
        type: String,
        enum: ["Active", "Completed", "Cancelled"],
        default: "Active",
    },
}, 
{ timestamps: true },
);

const contractModel = mongoose.model("contracts", contractSchema);

export default contractModel;