import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'owner', 'admin'], default: 'user' },
    profilePic: { type: String, default: '' },
    budget: { type: Number, default: 0 },
    location: { type: String, default: '' },
    lifestyle: {
      food: { type: String, enum: ['Veg', 'Non-Veg', 'Any'], default: 'Any' },
      sleep: { type: String, enum: ['Early Bird', 'Night Owl', 'Any'], default: 'Any' },
      smoke: { type: String, enum: ['Smoker', 'Non-Smoker', 'Any'], default: 'Any' },
    },
  },
  {
    timestamps: true,
  }
);

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model('User', userSchema);
export default User;
