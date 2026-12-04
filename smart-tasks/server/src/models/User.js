import mongoose, { mongo } from "mongoose";

const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, select: false },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    failedLoginAttempts: { type: Number, default: 0 },
    lockUntil: { type: Date, default: null },
    twoFactorEnabled: { type: Boolean, default: false },
    twoFactorSecret: { type: String, select: false },
    twoFactorPendingSecret: { type: String, select: false },
    recoveryCodeHashes: { type: [String], select: false },
    googleId: { type: String, unique: true, sparse: true },
  },
  { timestamps: true }
)

userSchema.set('toJSON', {
    transform: (doc, ret) => {
        delete ret.passwordHash;
        delete ret.twoFactorSecret;
        delete ret.twoFactorPendingSecret;
        delete ret.recoveryCodeHashes;
        delete ret.__v;
        return ret
    }
})

export default mongoose.model('User', userSchema)