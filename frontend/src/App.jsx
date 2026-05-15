import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Explore from './pages/Explore';
import Profile from './pages/Profile';
import ListingDetails from './pages/ListingDetails';
import Chat from './pages/Chat';
import AdminDashboard from './pages/AdminDashboard';
import CreateListing from './pages/CreateListing';
import ProtectedRoute from './components/ProtectedRoute';
import FindRoommates from './pages/FindRoommates';
import CreateRoommateProfile from './pages/CreateRoommateProfile';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/explore" element={<ProtectedRoute><Explore /></ProtectedRoute>} />
            <Route path="/create-listing" element={<ProtectedRoute ownerOrAdmin={true}><CreateListing /></ProtectedRoute>} />
            <Route path="/listing/:id" element={<ProtectedRoute><ListingDetails /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute adminOnly={true}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/find-roommates" element={<ProtectedRoute><FindRoommates /></ProtectedRoute>} />
            <Route path="/create-roommate-profile" element={<ProtectedRoute><CreateRoommateProfile /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
