import { useState, useEffect } from 'react';
import axios from 'axios';
import ListingCard from '../components/ListingCard';
import { Filter } from 'lucide-react';
import { indianCities } from '../utils/cities';

const Explore = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    location: '',
    type: '',
    genderPreference: '',
    maxPrice: ''
  });

  const fetchListings = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const { data } = await axios.get(`http://192.168.29.78:5000/api/listings?${queryParams}`);
      setListings(data);
    } catch (error) {
      console.error('Error fetching listings', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchListings();
  }, []); // Initial load

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilters = (e) => {
    e.preventDefault();
    fetchListings();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8 relative z-10">
        
        {/* Sidebar Filters */}
        <div className="w-full md:w-1/4">
          <div className="glass-card p-6 rounded-3xl sticky top-28">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Filter className="w-5 h-5 text-indigo-600" /> Filters
            </h2>
            <form onSubmit={applyFilters} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
                <select 
                  name="location"
                  className="input-glow w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none text-sm bg-white/50 backdrop-blur-sm transition-all"
                  value={filters.location}
                  onChange={handleFilterChange}
                >
                  <option value="">All Cities</option>
                  {indianCities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Type</label>
                <select name="type" className="input-glow w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none text-sm bg-white/50 backdrop-blur-sm transition-all" value={filters.type} onChange={handleFilterChange}>
                  <option value="">Any</option>
                  <option value="Room">Room</option>
                  <option value="PG">PG</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Gender</label>
                <select name="genderPreference" className="input-glow w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none text-sm bg-white/50 backdrop-blur-sm transition-all" value={filters.genderPreference} onChange={handleFilterChange}>
                  <option value="">Any</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Any">Co-ed / Any</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Max Rent (₹)</label>
                <input 
                  type="number" 
                  name="maxPrice"
                  placeholder="e.g. 15000"
                  className="input-glow w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none text-sm bg-white/50 backdrop-blur-sm transition-all"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                />
              </div>
              <button type="submit" className="w-full bg-gradient-primary text-white font-semibold py-3 rounded-xl shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 mt-6">
                Apply Filters
              </button>
            </form>
          </div>
        </div>

        {/* Listings Area */}
        <div className="w-full md:w-3/4">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Explore Accommodations</h1>
          
          {loading ? (
            <div className="flex justify-center items-center h-64 text-gray-500">Loading listings...</div>
          ) : listings.length === 0 ? (
            <div className="bg-white p-10 rounded-2xl text-center shadow-sm border border-gray-100 text-gray-500">
              No listings found matching your criteria. Try adjusting the filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {listings.map(listing => (
                <ListingCard key={listing._id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Explore;
