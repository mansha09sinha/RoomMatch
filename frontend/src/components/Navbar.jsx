import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Home, User, LogOut, MessageSquare, Settings, Menu, X, Users } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsOpen(false);
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center border-b border-gray-200/50">
      <Link to="/" className="text-2xl font-extrabold flex items-center gap-2 tracking-tight text-gray-900" onClick={closeMenu}>
        <Home className="w-7 h-7 text-indigo-600" /> RoomMatch
      </Link>
      
      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-6">
        {user ? (
          <>
            <Link to="/explore" className="text-gray-600 hover:text-indigo-600 font-medium transition">Explore</Link>
            <Link to="/find-roommates" className="text-gray-600 hover:text-indigo-600 font-medium transition flex items-center gap-1"><Users className="w-4 h-4"/> Roommates</Link>
            {(user.role === 'owner' || user.role === 'admin') && (
              <Link to="/create-listing" className="text-indigo-600 font-medium hover:text-indigo-800 transition">Add Property</Link>
            )}
            <Link to="/create-roommate-profile" className="text-indigo-600 font-medium hover:text-indigo-800 transition">List as Roommate</Link>
            <Link to="/chat" className="text-gray-600 hover:text-indigo-600 font-medium transition flex items-center gap-1"><MessageSquare className="w-4 h-4"/> Chat</Link>
            {user.role === 'admin' && (
              <Link to="/admin" className="text-gray-600 hover:text-indigo-600 font-medium transition flex items-center gap-1"><Settings className="w-4 h-4"/> Admin</Link>
            )}
            <Link to="/profile" className="text-gray-600 hover:text-indigo-600 font-medium transition flex items-center gap-1"><User className="w-4 h-4"/> Profile</Link>
            <button onClick={handleLogout} className="text-red-500 hover:text-red-700 font-medium transition flex items-center gap-1">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-gray-600 hover:text-indigo-600 font-medium transition">Login</Link>
            <Link to="/register" className="bg-gradient-primary text-white px-5 py-2.5 rounded-xl font-medium shadow-md shadow-indigo-200 transition duration-300 hover:shadow-lg hover:-translate-y-0.5">Sign Up</Link>
          </>
        )}
      </div>

      {/* Mobile Menu Button */}
      <button 
        className="md:hidden text-gray-700 hover:text-indigo-600 transition"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
      </button>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-[100%] left-0 w-full bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-lg md:hidden flex flex-col px-6 py-6 gap-4 z-40">
          {user ? (
            <>
              <Link to="/explore" onClick={closeMenu} className="text-lg font-medium text-gray-800 hover:text-indigo-600 transition">Explore</Link>
              <Link to="/find-roommates" onClick={closeMenu} className="text-lg font-medium text-gray-800 hover:text-indigo-600 transition flex items-center gap-2"><Users className="w-5 h-5"/> Find Roommates</Link>
              {(user.role === 'owner' || user.role === 'admin') && (
                <Link to="/create-listing" onClick={closeMenu} className="text-lg font-medium text-indigo-600 hover:text-indigo-800 transition">Add Property</Link>
              )}
              <Link to="/create-roommate-profile" onClick={closeMenu} className="text-lg font-medium text-indigo-600 hover:text-indigo-800 transition">List as Roommate</Link>
              <Link to="/chat" onClick={closeMenu} className="text-lg font-medium text-gray-800 hover:text-indigo-600 transition flex items-center gap-2"><MessageSquare className="w-5 h-5"/> Chat</Link>
              {user.role === 'admin' && (
                <Link to="/admin" onClick={closeMenu} className="text-lg font-medium text-gray-800 hover:text-indigo-600 transition flex items-center gap-2"><Settings className="w-5 h-5"/> Admin</Link>
              )}
              <Link to="/profile" onClick={closeMenu} className="text-lg font-medium text-gray-800 hover:text-indigo-600 transition flex items-center gap-2"><User className="w-5 h-5"/> Profile</Link>
              <button onClick={handleLogout} className="text-lg text-left text-red-500 hover:text-red-700 font-medium transition flex items-center gap-2 mt-2">
                <LogOut className="w-5 h-5" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={closeMenu} className="text-lg font-medium text-gray-800 hover:text-indigo-600 transition">Login</Link>
              <Link to="/register" onClick={closeMenu} className="bg-gradient-primary text-white text-center px-5 py-3 rounded-xl font-medium shadow-md w-full mt-2">Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
