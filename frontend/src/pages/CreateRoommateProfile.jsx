import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { indianCities } from '../utils/cities';

const CreateRoommateProfile = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    type: 'Need Property',
    habits: '',
    rentOrBudget: '',
    location: '',
    images: '',
    genderPreference: 'Any'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
      };

      const payload = {
        ...formData,
        images: formData.images ? formData.images.split(',').map(img => img.trim()) : []
      };

      await axios.post('http://192.168.29.78:5000/api/roommates', payload, config);
      navigate('/find-roommates');
    } catch (err) {
      setError(err.response && err.response.data.message ? err.response.data.message : err.message);
    }
    setLoading(false);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl relative">
      <div className="absolute top-20 left-0 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      
      <div className="glass-card rounded-3xl p-8 relative z-10">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">List as Roommate</h1>
        <p className="text-gray-500 mb-8 pb-6 border-b border-gray-100">Tell us what you're looking for to find the perfect match.</p>
        
        {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 font-medium text-sm border border-red-100">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-indigo-50/50 p-6 rounded-2xl border border-indigo-100/50">
            <label className="block text-sm font-semibold text-gray-800 mb-3">What is your current situation?</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className={`cursor-pointer rounded-xl border-2 p-4 flex flex-col items-center justify-center text-center transition-all ${formData.type === 'Need Property' ? 'border-indigo-600 bg-white shadow-md' : 'border-transparent bg-white/60 hover:bg-white'}`}>
                <input type="radio" name="type" value="Need Property" checked={formData.type === 'Need Property'} onChange={handleChange} className="sr-only" />
                <span className="font-bold text-gray-900">Need Property</span>
                <span className="text-xs text-gray-500 mt-1">I am looking for a flat to move into</span>
              </label>
              <label className={`cursor-pointer rounded-xl border-2 p-4 flex flex-col items-center justify-center text-center transition-all ${formData.type === 'Have Property' ? 'border-indigo-600 bg-white shadow-md' : 'border-transparent bg-white/60 hover:bg-white'}`}>
                <input type="radio" name="type" value="Have Property" checked={formData.type === 'Have Property'} onChange={handleChange} className="sr-only" />
                <span className="font-bold text-gray-900">Have Property</span>
                <span className="text-xs text-gray-500 mt-1">I have a flat and need a flatmate</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{formData.type === 'Have Property' ? 'Rent per month (₹)' : 'Max Budget (₹)'}</label>
              <input type="number" name="rentOrBudget" required className="input-glow w-full px-4 py-3 border border-gray-200 rounded-xl outline-none text-sm transition-all" value={formData.rentOrBudget} onChange={handleChange} placeholder={formData.type === 'Have Property' ? 'e.g. 12000' : 'e.g. 8000'} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{formData.type === 'Have Property' ? 'Property Location / City' : 'Preferred City'}</label>
              <select name="location" required className="input-glow w-full px-4 py-3 border border-gray-200 rounded-xl outline-none text-sm transition-all bg-white" value={formData.location} onChange={handleChange}>
                <option value="">Select a city</option>
                {indianCities.map(city => <option key={city} value={city}>{city}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Gender Preference for Roommate</label>
            <select name="genderPreference" required className="input-glow w-full px-4 py-3 border border-gray-200 rounded-xl outline-none text-sm transition-all bg-white" value={formData.genderPreference} onChange={handleChange}>
              <option value="Any">Any / Co-ed</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {formData.type === 'Have Property' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Property Images (Comma separated URLs)</label>
              <input type="text" name="images" className="input-glow w-full px-4 py-3 border border-gray-200 rounded-xl outline-none text-sm transition-all" value={formData.images} onChange={handleChange} placeholder="https://image1.jpg, https://image2.jpg" />
              <p className="text-xs text-gray-400 mt-1.5">Provide links to images of your room/flat so others can see it.</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Daily Habits & Do's/Don'ts</label>
            <textarea name="habits" required rows="4" className="input-glow w-full px-4 py-3 border border-gray-200 rounded-xl outline-none text-sm transition-all resize-none" value={formData.habits} onChange={handleChange} placeholder="e.g. I wake up early, prefer a quiet environment, no loud music after 10 PM. Non-vegetarians welcome but no cooking meat at home..."></textarea>
          </div>

          <div className="pt-6">
            <button type="submit" disabled={loading} className="w-full bg-gradient-primary text-white font-semibold py-3.5 rounded-xl shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-50 flex justify-center items-center gap-2">
              {loading ? 'Publishing...' : 'Publish Roommate Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateRoommateProfile;
