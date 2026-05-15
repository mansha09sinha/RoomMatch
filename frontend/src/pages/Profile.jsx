import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { indianCities } from '../utils/cities';

const Profile = () => {
  const { user, updateProfile } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: '',
    budget: '',
    location: '',
    food: 'Any',
    sleep: 'Any',
    smoke: 'Any',
  });
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        budget: user.budget || '',
        location: user.location || '',
        food: user.lifestyle?.food || 'Any',
        sleep: user.lifestyle?.sleep || 'Any',
        smoke: user.lifestyle?.smoke || 'Any',
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` }
      };
      
      const updateData = {
        name: formData.name,
        budget: Number(formData.budget),
        location: formData.location,
        lifestyle: {
          food: formData.food,
          sleep: formData.sleep,
          smoke: formData.smoke
        }
      };

      const { data } = await axios.put('http://192.168.29.78:5000/api/users/profile', updateData, config);
      updateProfile(data);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Failed to update profile', error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-3xl">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">My Profile</h1>
        
        {success && <div className="bg-green-50 text-green-600 p-4 rounded-lg mb-6">Profile updated successfully!</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input 
                type="text" 
                name="name"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input 
                type="email" 
                disabled
                className="w-full px-4 py-2 border rounded-lg bg-gray-50 text-gray-500 outline-none"
                value={user?.email || ''}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Budget (₹)</label>
              <input 
                type="number" 
                name="budget"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none"
                value={formData.budget}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Location</label>
              <select 
                name="location"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none bg-white"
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

          <h3 className="text-lg font-bold text-gray-900 mt-8 mb-4 border-b pb-2">Lifestyle Preferences</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Food Habits</label>
              <select name="food" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none" value={formData.food} onChange={handleChange}>
                <option value="Any">Any</option>
                <option value="Veg">Veg</option>
                <option value="Non-Veg">Non-Veg</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sleep Schedule</label>
              <select name="sleep" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none" value={formData.sleep} onChange={handleChange}>
                <option value="Any">Any</option>
                <option value="Early Bird">Early Bird</option>
                <option value="Night Owl">Night Owl</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Smoking</label>
              <select name="smoke" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none" value={formData.smoke} onChange={handleChange}>
                <option value="Any">Any</option>
                <option value="Smoker">Smoker</option>
                <option value="Non-Smoker">Non-Smoker</option>
              </select>
            </div>
          </div>

          <div className="pt-6">
            <button 
              type="submit" 
              className="w-full bg-gradient-primary text-white font-semibold py-3.5 rounded-xl shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
