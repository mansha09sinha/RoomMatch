import { useState, useEffect, useContext, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import io from 'socket.io-client';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Send } from 'lucide-react';

const ENDPOINT = 'http://192.168.29.78:5000';
var socket;

const Chat = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [socketConnected, setSocketConnected] = useState(false);
  
  // Use state from navigation if available, else just a placeholder for direct chat visits
  const ownerId = location.state?.ownerId;
  const ownerName = location.state?.ownerName || 'Owner';

  const messagesEndRef = useRef(null);

  useEffect(() => {
    socket = io(ENDPOINT);
    socket.emit('setup', user._id);
    socket.on('connected', () => setSocketConnected(true));

    return () => {
      socket.disconnect();
    };
  }, [user]);

  useEffect(() => {
    if (!ownerId) return;

    const fetchMessages = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get(`http://192.168.29.78:5000/api/chat/${ownerId}`, config);
        setMessages(data);

        // Join room logic (simple: room id is sorted combination of user IDs)
        const roomId = [user._id, ownerId].sort().join('_');
        socket.emit('join_room', roomId);
      } catch (error) {
        console.error('Error fetching messages', error);
      }
    };

    fetchMessages();
  }, [ownerId, user]);

  useEffect(() => {
    socket.on('receive_message', (messageReceived) => {
      setMessages([...messages, messageReceived]);
    });
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !ownerId) return;

    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post('http://192.168.29.78:5000/api/chat', {
        receiverId: ownerId,
        content: newMessage
      }, config);

      const roomId = [user._id, ownerId].sort().join('_');
      socket.emit('send_message', { ...data, room: roomId });
      
      setMessages([...messages, data]);
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message', error);
    }
  };

  if (!ownerId) {
    return (
      <div className="min-h-[calc(100vh-72px)] flex items-center justify-center bg-gray-50">
        <div className="text-gray-500 text-center">
          <p className="text-xl mb-2">No active chat selected.</p>
          <p>Go to a listing and click "Message Owner" to start a conversation.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl h-[calc(100vh-72px)] flex flex-col">
      <div className="bg-white rounded-t-2xl shadow-sm border border-gray-100 p-4 border-b">
        <h2 className="text-lg font-bold text-gray-900">Chat with {ownerName}</h2>
      </div>
      
      <div className="flex-1 bg-gray-50 overflow-y-auto p-4 flex flex-col gap-3">
        {messages.map((msg, idx) => (
          <div key={idx} className={`max-w-[70%] rounded-2xl px-4 py-2 ${msg.sender === user._id ? 'bg-indigo-600 text-white self-end' : 'bg-white text-gray-800 self-start shadow-sm border border-gray-100'}`}>
            {msg.content}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-white p-4 rounded-b-2xl border border-gray-100 shadow-sm border-t-0">
        <form onSubmit={sendMessage} className="flex gap-2">
          <input 
            type="text" 
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-600 outline-none bg-gray-50"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl shadow-sm transition flex items-center justify-center">
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;
