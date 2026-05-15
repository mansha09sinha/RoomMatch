import RoommateProfile from '../models/RoommateProfile.js';

// @desc    Create or update a roommate profile
// @route   POST /api/roommates
// @access  Private
const createOrUpdateRoommateProfile = async (req, res) => {
  const { type, habits, rentOrBudget, location, images, genderPreference } = req.body;

  try {
    let profile = await RoommateProfile.findOne({ user: req.user._id });

    if (profile) {
      // Update existing profile
      profile.type = type || profile.type;
      profile.habits = habits || profile.habits;
      profile.rentOrBudget = rentOrBudget || profile.rentOrBudget;
      profile.location = location || profile.location;
      profile.images = images || profile.images;
      profile.genderPreference = genderPreference || profile.genderPreference;
      
      const updatedProfile = await profile.save();
      res.json(updatedProfile);
    } else {
      // Create new profile
      profile = await RoommateProfile.create({
        user: req.user._id,
        type,
        habits,
        rentOrBudget,
        location,
        images,
        genderPreference
      });
      res.status(201).json(profile);
    }
  } catch (error) {
    res.status(400);
    throw new Error(error.message);
  }
};

// @desc    Get all roommate profiles
// @route   GET /api/roommates
// @access  Public
const getRoommates = async (req, res) => {
  const { type, location, genderPreference } = req.query;

  const keyword = {};
  if (type) keyword.type = type;
  if (location) keyword.location = { $regex: location, $options: 'i' };
  if (genderPreference && genderPreference !== 'Any') keyword.genderPreference = genderPreference;

  const profiles = await RoommateProfile.find({ ...keyword }).populate('user', 'name profilePic lifestyle');
  
  res.json(profiles);
};

// @desc    Delete a roommate profile
// @route   DELETE /api/roommates/:id
// @access  Private
const deleteRoommateProfile = async (req, res) => {
  const profile = await RoommateProfile.findById(req.params.id);

  if (profile) {
    if (profile.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Not authorized to delete this profile');
    }
    await profile.deleteOne();
    res.json({ message: 'Profile removed' });
  } else {
    res.status(404);
    throw new Error('Profile not found');
  }
};

export { createOrUpdateRoommateProfile, getRoommates, deleteRoommateProfile };
