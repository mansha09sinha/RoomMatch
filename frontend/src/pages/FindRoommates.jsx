import { useState, useEffect } from 'react';
import axios from 'axios';
import RoommateCard from '../components/RoommateCard';
import { Filter, Users } from 'lucide-react';
import { indianCities } from '../utils/cities';
import { motion } from 'framer-motion';

const FindRoommates = () => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: '',
    location: '',
    genderPreference: ''
  });

  const fetchProfiles = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams(filters).toString();
      // Using import.meta.env.VITE_API_URL or relative fallback
      const { data } = await axios.get(`http://192.168.29.78:5000/api/roommates?${queryParams}`);
      setProfiles(data);
    } catch (error) {
      console.error('Error fetching roommate profiles', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilters = (e) => {
    e.preventDefault();
    fetchProfiles();
  };

  return (
    <div className="container mx-auto px-4 py-8 relative min-h-[calc(100vh-72px)]">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10"></div>

      <div className="flex flex-col md:flex-row gap-8 relative z-10">
        
        {/* Sidebar Filters */}
        <div className="w-full md:w-1/4">
          <div className="glass-card p-6 rounded-3xl sticky top-28">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Filter className="w-5 h-5 text-indigo-600" /> Filters
            </h2>
            <form onSubmit={applyFilters} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Looking For</label>
                <select name="type" className="input-glow w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none text-sm bg-white/50 backdrop-blur-sm transition-all" value={filters.type} onChange={handleFilterChange}>
                  <option value="">Anyone</option>
                  <option value="Have Property">Someone with a Property</option>
                  <option value="Need Property">Someone to hunt with</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">City/Location</label>
                <select 
                  name="location"
                  className="input-glow w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none text-sm bg-white/50 backdrop-blur-sm transition-all"
                  value={filters.location}
                  onChange={handleFilterChange}
                >
                  <option value="">Any Location</option>
                  {indianCities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Gender Preference</label>
                <select name="genderPreference" className="input-glow w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none text-sm bg-white/50 backdrop-blur-sm transition-all" value={filters.genderPreference} onChange={handleFilterChange}>
                  <option value="">Any</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Any">Co-ed / Any</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-gradient-primary text-white font-semibold py-3 rounded-xl shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 mt-6">
                Apply Filters
              </button>
            </form>
          </div>
        </div>

        {/* Listings Area */}
        <div className="w-full md:w-3/4">
          <div className="mb-8 bg-white/60 backdrop-blur-md p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Users className="w-6 h-6 text-indigo-600" /> Find Roommates
              </h1>
              <p className="text-gray-500 text-sm mt-1">Connect with people looking for flatmates or hunting for a new place.</p>
            </div>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center h-64 text-gray-500">Loading profiles...</div>
          ) : profiles.length === 0 ? (
            <div className="glass-card p-10 rounded-3xl text-center text-gray-500">
              No roommates found matching your criteria. Be the first to list yourself!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {profiles.map(profile => (
                <RoommateCard key={profile._id} profile={profile} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FindRoommates;
