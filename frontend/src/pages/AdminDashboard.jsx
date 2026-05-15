import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Trash2 } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        
        const [usersRes, listingsRes] = await Promise.all([
          axios.get('http://192.168.29.78:5000/api/users', config),
          axios.get('http://192.168.29.78:5000/api/listings')
        ]);
        
        setUsers(usersRes.data);
        setListings(listingsRes.data);
      } catch (error) {
        console.error('Error fetching admin data', error);
      }
      setLoading(false);
    };

    if (user && user.role === 'admin') {
      fetchData();
    }
  }, [user]);

  const deleteListing = async (id) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`http://192.168.29.78:5000/api/listings/${id}`, config);
      setListings(listings.filter(listing => listing._id !== id));
    } catch (error) {
      console.error('Error deleting listing', error);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`http://192.168.29.78:5000/api/users/${id}`, config);
      setUsers(users.filter(u => u._id !== id));
    } catch (error) {
      console.error('Error deleting user', error);
    }
  };

  if (loading) return <div className="text-center mt-20">Loading admin data...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Users Management */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">Manage Users ({users.length})</h2>
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
            {users.map(u => (
              <div key={u._id} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg border border-transparent hover:border-gray-100 transition">
                <div>
                  <div className="font-semibold text-gray-900">{u.name} {u.role === 'admin' && <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full ml-2">Admin</span>}</div>
                  <div className="text-sm text-gray-500">{u.email}</div>
                </div>
                {u._id !== user._id && (
                  <button onClick={() => deleteUser(u._id)} className="text-red-500 hover:text-red-700 p-2 bg-red-50 rounded-lg transition">
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Listings Management */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">Manage Listings ({listings.length})</h2>
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
            {listings.map(listing => (
              <div key={listing._id} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg border border-transparent hover:border-gray-100 transition">
                <div>
                  <div className="font-semibold text-gray-900 truncate max-w-[200px]">{listing.title}</div>
                  <div className="text-sm text-gray-500">{listing.location}</div>
                </div>
                <button onClick={() => deleteListing(listing._id)} className="text-red-500 hover:text-red-700 p-2 bg-red-50 rounded-lg transition">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
