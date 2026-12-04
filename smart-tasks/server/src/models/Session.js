import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
    user: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true},
    tokenHash: { type: String, required: true, index: true },
    familyId: {type: String, required: true, index: true},
    userAgent: String,
    ip: String,
    expiresAt: {type: Date, required: true},
    invokedAt: {type: Date, default: null}
    },
    { timestamps: true}
)

sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

export default mongoose.model('Session', sessionSchema)