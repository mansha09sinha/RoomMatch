import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { MapPin, IndianRupee, Users, CheckCircle, MessageSquare, Trash2, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const ListingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [matchScore, setMatchScore] = useState(null);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const { data } = await axios.get(`http://192.168.29.78:5000/api/listings/${id}`);
        setListing(data);
        calculateMatch(data.owner, user);
      } catch (error) {
        console.error('Error fetching listing details', error);
      }
      setLoading(false);
    };

    fetchListing();
  }, [id, user]);

  const calculateMatch = (owner, currentUser) => {
    if (!owner || !currentUser || !currentUser.lifestyle || !owner.lifestyle) return;
    
    let score = 0;
    if (Math.abs(currentUser.budget - owner.budget) <= 5000) score += 30;
    if (currentUser.lifestyle.food === owner.lifestyle.food || currentUser.lifestyle.food === 'Any' || owner.lifestyle.food === 'Any') score += 30;
    if (currentUser.lifestyle.sleep === owner.lifestyle.sleep || currentUser.lifestyle.sleep === 'Any' || owner.lifestyle.sleep === 'Any') score += 20;
    if (currentUser.lifestyle.smoke === owner.lifestyle.smoke || currentUser.lifestyle.smoke === 'Any' || owner.lifestyle.smoke === 'Any') score += 20;

    setMatchScore(score);
  };

  const handleMessageOwner = () => {
    navigate('/chat', { state: { ownerId: listing.owner._id, ownerName: listing.owner.name } });
  };

  if (loading) return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
    </div>
  );
  if (!listing) return <div className="text-center mt-20 text-red-500 font-medium">Listing not found.</div>;

  return (
    <div className="bg-[#fafaf9] min-h-screen pb-20">
      {/* Edge-to-edge Header Image */}
      <div className="relative h-[50vh] min-h-[400px] w-full bg-gray-900">
        {listing.images && listing.images.length > 0 ? (
           <img src={listing.images[0]} alt={listing.title} className="w-full h-full object-cover opacity-80" />
        ) : (
           <div className="w-full h-full flex items-center justify-center text-gray-500 bg-gray-800">No Image Available</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#fafaf9] via-transparent to-black/30"></div>
        
        <button onClick={() => navigate('/explore')} className="absolute top-8 left-8 glass text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white/20 transition backdrop-blur-md">
          <ArrowLeft className="w-4 h-4" /> Back to Explore
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl -mt-32 relative z-10"
      >
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-card rounded-3xl p-8 sm:p-10 border-0 shadow-xl shadow-indigo-100/50">
              <div className="inline-block bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-6 shadow-sm border border-indigo-200/50">
                {listing.type}
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight leading-tight">{listing.title}</h1>
              <div className="flex items-center text-gray-500 text-lg mb-8 font-light">
                <MapPin className="w-5 h-5 mr-2 text-indigo-500" /> {listing.location}
              </div>

              <div className="prose prose-lg text-gray-600 mb-10 max-w-none font-light leading-relaxed">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-outfit">About this property</h3>
                <p>{listing.description}</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 font-outfit">Amenities</h3>
                {listing.amenities && listing.amenities.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {listing.amenities.map((item, index) => (
                      <div key={index} className="flex items-center text-gray-700 bg-gray-50 px-4 py-3 rounded-2xl border border-gray-100">
                        <CheckCircle className="w-5 h-5 text-indigo-500 mr-3 shrink-0" /> 
                        <span className="font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 font-light">No amenities listed.</p>
                )}
              </div>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="space-y-6">
            <div className="glass-card rounded-3xl p-8 sticky top-28 border-0 shadow-xl shadow-indigo-100/50">
              <div className="text-center mb-8 pb-8 border-b border-gray-100">
                <div className="text-gray-500 mb-2 font-medium tracking-wide uppercase text-sm">Monthly Rent</div>
                <div className="text-5xl font-extrabold text-gray-900 flex items-center justify-center tracking-tight">
                  <IndianRupee className="w-8 h-8 mr-1 text-indigo-600" /> {listing.rent}
                </div>
                <div className="mt-4 inline-flex items-center bg-gray-50 text-gray-700 px-4 py-2 rounded-full text-sm font-medium border border-gray-200">
                  <Users className="w-4 h-4 mr-2 text-indigo-500" /> Preffered: {listing.genderPreference}
                </div>
              </div>

              <div className="text-center">
                <h3 className="font-bold text-gray-900 mb-4 text-lg">Hosted by</h3>
                <div className="w-20 h-20 bg-gradient-primary text-white rounded-full flex items-center justify-center text-3xl font-extrabold mx-auto mb-4 shadow-lg shadow-indigo-200">
                  {listing.owner.name ? listing.owner.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div className="font-bold text-gray-900 text-xl">{listing.owner.name}</div>
                
                {matchScore !== null && matchScore > 0 && (
                  <div className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100">
                    <div className="text-sm text-indigo-900/70 mb-1 font-semibold uppercase tracking-wider">Compatibility Score</div>
                    <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-primary my-2">{matchScore}%</div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4 mb-2">
                      <div className="bg-gradient-primary h-2.5 rounded-full" style={{ width: `${matchScore}%` }}></div>
                    </div>
                    <p className="text-xs text-indigo-900/60 font-medium">Based on lifestyle & budget</p>
                  </div>
                )}

                {user._id !== listing.owner._id ? (
                  <button 
                    onClick={handleMessageOwner}
                    className="w-full mt-8 bg-gradient-primary text-white font-semibold py-4 rounded-2xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2 text-lg"
                  >
                    <MessageSquare className="w-5 h-5" /> Message Owner
                  </button>
                ) : (
                  <button 
                    onClick={async () => {
                      if(window.confirm('Are you sure you want to delete this property?')) {
                        try {
                          await axios.delete(`http://192.168.29.78:5000/api/listings/${listing._id}`, { headers: { Authorization: `Bearer ${user.token}` } });
                          navigate('/explore');
                        } catch (err) {
                          console.error(err);
                        }
                      }
                    }}
                    className="w-full mt-8 bg-white border-2 border-red-100 text-red-600 hover:bg-red-50 hover:border-red-200 font-semibold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 text-lg"
                  >
                    <Trash2 className="w-5 h-5" /> Delete Property
                  </button>
                )}
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default ListingDetails;
