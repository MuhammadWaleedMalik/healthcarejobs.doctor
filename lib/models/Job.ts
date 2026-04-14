import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IJob extends Document {
  jobName: string;
  description: string;
  workingHours: string;
  salaryDescription: string;
  companyName: string;
  experienceRequired: string;
  profession?: string;
  location?: string;
  employerId: Types.ObjectId;
  status: 'PendingApproval' | 'Approved' | 'Closed';
}

const JobSchema = new Schema<IJob>(
  {
    jobName: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    workingHours: { type: String, required: true },
    salaryDescription: { type: String, required: true },
    companyName: { type: String, required: true, trim: true },
    experienceRequired: { type: String, required: true },
    profession: { type: String },
    location: { type: String },
    employerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['PendingApproval', 'Approved', 'Closed'],
      default: 'PendingApproval',
    },
  },
  { timestamps: true }
);

export default mongoose.models.Job || mongoose.model<IJob>('Job', JobSchema);
