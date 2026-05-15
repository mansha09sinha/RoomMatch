import { Link } from 'react-router-dom';
import { MapPin, IndianRupee, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const ListingCard = ({ listing }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/listing/${listing._id}`} className="glass-card rounded-2xl overflow-hidden block group">
        <div className="h-56 bg-gray-200 relative overflow-hidden">
          {listing.images && listing.images.length > 0 ? (
            <img src={listing.images[0]} alt={listing.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-100">No Image</div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-indigo-700 shadow-sm uppercase tracking-wider">
            {listing.type}
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-extrabold text-gray-900 mb-2 truncate group-hover:text-indigo-600 transition-colors">{listing.title}</h3>
          <div className="flex items-center text-gray-500 mb-4 text-sm font-light">
            <MapPin className="w-4 h-4 mr-1 text-gray-400" /> {listing.location}
          </div>
          <div className="flex justify-between items-center mb-5 text-sm">
            <div className="flex items-center text-gray-900 font-bold text-lg">
              <IndianRupee className="w-5 h-5 mr-0.5 text-indigo-600" /> {listing.rent}
              <span className="text-gray-400 text-sm font-normal ml-1">/mo</span>
            </div>
            <div className="flex items-center text-gray-500 bg-gray-100 px-3 py-1 rounded-full text-xs font-medium">
              <Users className="w-3.5 h-3.5 mr-1.5" /> {listing.genderPreference}
            </div>
          </div>
          <div className="pt-4 border-t border-gray-100/50 flex items-center">
            {listing.owner && (
              <>
                <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-xs mr-3 shadow-sm">
                  {listing.owner.name ? listing.owner.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="text-sm text-gray-600 truncate font-medium">{listing.owner.name}</span>
              </>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ListingCard;
