import mongoose from 'mongoose';

const roommateProfileSchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    type: { type: String, enum: ['Have Property', 'Need Property'], required: true },
    habits: { type: String, required: true },
    rentOrBudget: { type: Number, required: true },
    location: { type: String, required: true },
    images: [{ type: String }],
    genderPreference: { type: String, enum: ['Male', 'Female', 'Any'], default: 'Any' },
  },
  {
    timestamps: true,
  }
);

const RoommateProfile = mongoose.model('RoommateProfile', roommateProfileSchema);
export default RoommateProfile;
