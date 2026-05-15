import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { indianCities } from '../utils/cities';

const CreateListing = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    rent: '',
    location: '',
    type: 'Room',
    genderPreference: 'Any',
    amenities: '',
    imageUrl: '', // Simple single image URL for college project
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` },
      };

      // Convert comma-separated amenities to array
      const amenitiesArray = formData.amenities
        .split(',')
        .map((item) => item.trim())
        .filter((item) => item !== '');

      const newListing = {
        title: formData.title,
        description: formData.description,
        rent: Number(formData.rent),
        location: formData.location,
        type: formData.type,
        genderPreference: formData.genderPreference,
        amenities: amenitiesArray,
        images: formData.imageUrl ? [formData.imageUrl] : [],
      };

      const { data } = await axios.post('http://192.168.29.78:5000/api/listings', newListing, config);
      
      // Redirect to the newly created listing
      navigate(`/listing/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create listing');
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl relative">
      <div className="absolute top-20 left-0 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      
      <div className="glass-card rounded-3xl p-8 sm:p-10 border-0 relative z-10">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8 border-b border-gray-100 pb-6 tracking-tight">Add Your Property</h1>
        
        {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Property Title *</label>
            <input 
              type="text" 
              name="title"
              required
              placeholder="e.g. Spacious 1BHK in MP Nagar"
              className="input-glow w-full px-4 py-3 rounded-xl border border-gray-200 outline-none transition-all bg-white/70"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Description *</label>
            <textarea 
              name="description"
              required
              rows="4"
              placeholder="Describe your property..."
              className="input-glow w-full px-4 py-3 rounded-xl border border-gray-200 outline-none transition-all bg-white/70"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Monthly Rent (₹) *</label>
              <input 
                type="number" 
                name="rent"
                required
                placeholder="e.g. 5000"
                className="input-glow w-full px-4 py-3 rounded-xl border border-gray-200 outline-none transition-all bg-white/70"
                value={formData.rent}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">City *</label>
              <select 
                name="location"
                required
                className="input-glow w-full px-4 py-3 rounded-xl border border-gray-200 outline-none transition-all bg-white/70"
                value={formData.location}
                onChange={handleChange}
              >
                <option value="">Select a City</option>
                {indianCities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Property Type *</label>
              <select 
                name="type"
                className="input-glow w-full px-4 py-3 rounded-xl border border-gray-200 outline-none transition-all bg-white/70"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="Room">Room</option>
                <option value="PG">PG</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Gender Preference *</label>
              <select 
                name="genderPreference"
                className="input-glow w-full px-4 py-3 rounded-xl border border-gray-200 outline-none transition-all bg-white/70"
                value={formData.genderPreference}
                onChange={handleChange}
              >
                <option value="Any">Any / Co-ed</option>
                <option value="Male">Boys Only</option>
                <option value="Female">Girls Only</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Amenities (comma separated)</label>
            <input 
              type="text" 
              name="amenities"
              placeholder="e.g. WiFi, AC, Food, Laundry"
              className="input-glow w-full px-4 py-3 rounded-xl border border-gray-200 outline-none transition-all bg-white/70"
              value={formData.amenities}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Image URL (Optional)</label>
            <input 
              type="text" 
              name="imageUrl"
              placeholder="Paste an image URL (e.g. Unsplash link)"
              className="input-glow w-full px-4 py-3 rounded-xl border border-gray-200 outline-none transition-all bg-white/70"
              value={formData.imageUrl}
              onChange={handleChange}
            />
            <p className="text-xs text-gray-500 mt-2 font-light">For this college project, simply paste an image link from the web.</p>
          </div>

          <div className="pt-6">
            <button 
              type="submit" 
              disabled={loading}
              className={`w-full bg-gradient-primary text-white font-semibold py-4 rounded-xl shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? 'Publishing...' : 'Publish Property'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateListing;
