import Listing from '../models/Listing.js';

// @desc    Fetch all listings
// @route   GET /api/listings
// @access  Public
const getListings = async (req, res) => {
  const { type, location, minPrice, maxPrice, genderPreference } = req.query;

  const filter = {};
  if (type) filter.type = type;
  if (location) filter.location = { $regex: location, $options: 'i' };
  if (genderPreference && genderPreference !== 'Any') filter.genderPreference = genderPreference;
  if (minPrice || maxPrice) {
    filter.rent = {};
    if (minPrice) filter.rent.$gte = Number(minPrice);
    if (maxPrice) filter.rent.$lte = Number(maxPrice);
  }

  const listings = await Listing.find(filter).populate('owner', 'name profilePic');
  res.json(listings);
};

// @desc    Fetch single listing
// @route   GET /api/listings/:id
// @access  Public
const getListingById = async (req, res) => {
  const listing = await Listing.findById(req.params.id).populate('owner', 'name profilePic lifestyle budget email');

  if (listing) {
    res.json(listing);
  } else {
    res.status(404);
    throw new Error('Listing not found');
  }
};

// @desc    Create a listing
// @route   POST /api/listings
// @access  Private (Owner/Admin)
const createListing = async (req, res) => {
  if (req.user.role !== 'owner' && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to create listings. Must be an owner.');
  }

  const { title, description, rent, location, amenities, genderPreference, type } = req.body;
  // In a real app, handle image uploads here and get URLs
  
  const listing = new Listing({
    title,
    description,
    rent,
    location,
    amenities: amenities || [],
    images: req.body.images || [], // Simple approach for now
    genderPreference,
    type,
    owner: req.user._id,
  });

  const createdListing = await listing.save();
  res.status(201).json(createdListing);
};

// @desc    Delete a listing
// @route   DELETE /api/listings/:id
// @access  Private
const deleteListing = async (req, res) => {
  const listing = await Listing.findById(req.params.id);

  if (listing) {
    if (listing.owner.toString() === req.user._id.toString() || req.user.role === 'admin') {
      await listing.deleteOne();
      res.json({ message: 'Listing removed' });
    } else {
      res.status(401);
      throw new Error('Not authorized to delete this listing');
    }
  } else {
    res.status(404);
    throw new Error('Listing not found');
  }
};

export { getListings, getListingById, createListing, deleteListing };
