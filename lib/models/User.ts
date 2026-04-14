import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  phoneNumber?: string;
  description?: string;
  experience?: string;
  profession?: string;
  companyName?: string;
  role: 'Admin' | 'Employer' | 'JobSeeker';
  status: 'Active' | 'TemporarilyBanned' | 'Deleted';
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    phoneNumber: { type: String, trim: true },
    description: { type: String },
    experience: { type: String },
    profession: { type: String },
    companyName: { type: String },
    role: { type: String, enum: ['Admin', 'Employer', 'JobSeeker'], default: 'JobSeeker' },
    status: { type: String, enum: ['Active', 'TemporarilyBanned', 'Deleted'], default: 'Active' },
  },
  { timestamps: true }
);

// Hash password before saving — async hooks must NOT call next() in Mongoose 6+
UserSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

UserSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
