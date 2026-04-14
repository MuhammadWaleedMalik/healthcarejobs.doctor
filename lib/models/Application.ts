import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IApplication extends Document {
  jobId: Types.ObjectId;
  seekerId: Types.ObjectId;
  coverLetter?: string;
  status: 'Pending' | 'Accepted' | 'Rejected' | 'Deleted';
}

const ApplicationSchema = new Schema<IApplication>(
  {
    jobId: { type: Schema.Types.ObjectId, ref: 'Job', required: true },
    seekerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    coverLetter: { type: String },
    status: {
      type: String,
      enum: ['Pending', 'Accepted', 'Rejected', 'Deleted'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

// Prevent duplicate applications
ApplicationSchema.index({ jobId: 1, seekerId: 1 }, { unique: true });

export default mongoose.models.Application ||
  mongoose.model<IApplication>('Application', ApplicationSchema);
