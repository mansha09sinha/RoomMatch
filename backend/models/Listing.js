import mongoose from 'mongoose';

const listingSchema = mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    title: { type: String, required: true },
    description: { type: String, required: true },
    rent: { type: Number, required: true },
    location: { type: String, required: true },
    amenities: [{ type: String }],
    images: [{ type: String }],
    genderPreference: { type: String, enum: ['Male', 'Female', 'Any'], default: 'Any' },
    type: { type: String, enum: ['Room', 'PG'], required: true },
  },
  {
    timestamps: true,
  }
);

const Listing = mongoose.model('Listing', listingSchema);
export default Listing;
