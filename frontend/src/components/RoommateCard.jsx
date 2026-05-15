import { Link } from 'react-router-dom';
import { MapPin, IndianRupee, User, Info, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const RoommateCard = ({ profile }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="glass-card rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
    >
      {profile.type === 'Have Property' && profile.images && profile.images.length > 0 ? (
        <div className="relative h-48 overflow-hidden">
          <img 
            src={profile.images[0]} 
            alt="Property" 
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
          />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-indigo-700 shadow-sm flex items-center gap-1">
            <MapPin className="w-3 h-3" /> {profile.location}
          </div>
          <div className="absolute bottom-4 right-4 bg-indigo-600 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-md">
            Has Property
          </div>
        </div>
      ) : (
        <div className="relative h-32 bg-gradient-to-r from-indigo-500 to-purple-500 overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="z-10 text-white text-center px-4">
            <h3 className="text-xl font-bold">Looking for Property</h3>
            <p className="text-sm opacity-90 flex items-center justify-center gap-1 mt-1"><MapPin className="w-3 h-3" /> Preferred: {profile.location}</p>
          </div>
        </div>
      )}

      <div className="p-6 relative">
        {/* User Info overlaying the image edge */}
        <div className="flex items-center gap-3 mb-4 -mt-10 relative z-20">
          <img 
            src={profile.user?.profilePic || 'https://via.placeholder.com/150'} 
            alt={profile.user?.name}
            className="w-16 h-16 rounded-full border-4 border-white shadow-md object-cover bg-white"
          />
          <div className="pt-8">
            <h3 className="font-bold text-lg text-gray-900 leading-tight">{profile.user?.name}</h3>
            <p className="text-sm text-gray-500">{profile.genderPreference} preferred</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm bg-gray-50/80 rounded-xl p-3">
            <div className="flex items-center gap-1.5 text-gray-600 font-medium">
              <IndianRupee className="w-4 h-4 text-emerald-500" />
              {profile.type === 'Have Property' ? 'Rent:' : 'Budget:'}
            </div>
            <span className="font-bold text-gray-900 text-base">₹{profile.rentOrBudget}/mo</span>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-indigo-500" /> Lifestyle & Habits
            </h4>
            <div className="flex flex-wrap gap-2 mb-3">
              {profile.user?.lifestyle && Object.entries(profile.user.lifestyle).map(([key, val]) => (
                val !== 'Any' && (
                  <span key={key} className="bg-indigo-50 text-indigo-700 text-xs px-2.5 py-1 rounded-lg font-medium border border-indigo-100/50">
                    {val}
                  </span>
                )
              ))}
            </div>
            <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed bg-white/50 p-3 rounded-xl border border-gray-100">
              "{profile.habits}"
            </p>
          </div>
        </div>

        <Link 
          to={`/chat/${profile.user?._id}`}
          className="mt-6 w-full bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          <MessageSquare className="w-4 h-4" /> Message {profile.user?.name?.split(' ')[0]}
        </Link>
      </div>
    </motion.div>
  );
};

export default RoommateCard;
