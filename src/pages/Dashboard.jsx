import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { Shield, AlertCircle, Zap, Users } from 'lucide-react';

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [protectedData, setProtectedData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchProtectedData();
  }, []);

  const fetchProtectedData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/protected');
      setProtectedData(response.data);
      toast.success('Data loaded successfully');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to fetch protected data';
      setError(errorMsg);
      toast.error(errorMsg);
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Welcome, {user?.username || 'User'}! 👋
              </h1>
              <p className="text-gray-600">
                You have successfully authenticated with JWT. Here's your protected dashboard.
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {/* Authentication Status */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Authentication</p>
                    <p className="text-2xl font-bold text-gray-900 mt-2">Verified</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <Shield className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </div>

              {/* Current User */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Logged In As</p>
                    <p className="text-2xl font-bold text-gray-900 mt-2">{user?.username || 'User'}</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>

              {/* Token Status */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">JWT Token</p>
                    <p className="text-2xl font-bold text-gray-900 mt-2">Active</p>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <Zap className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Protected Data Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-900">Protected Data</h2>
                <p className="text-gray-600 text-sm mt-1">
                  This data is fetched from a protected API endpoint with your JWT token
                </p>
              </div>

              <div className="p-6">
                {loading ? (
                  <div className="flex justify-center items-center py-12">
                    <div className="text-center">
                      <div className="inline-block">
                        <div className="w-12 h-12 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin"></div>
                      </div>
                      <p className="mt-4 text-indigo-600 font-medium">Loading protected data...</p>
                    </div>
                  </div>
                ) : error ? (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-red-900">Failed to Fetch Data</h3>
                      <p className="text-red-700 text-sm mt-1">{error}</p>
                      <button
                        onClick={fetchProtectedData}
                        className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium"
                      >
                        Retry
                      </button>
                    </div>
                  </div>
                ) : protectedData ? (
                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <pre className="text-sm overflow-x-auto text-gray-900 font-mono">
                        {JSON.stringify(protectedData, null, 2)}
                      </pre>
                    </div>
                    <p className="text-xs text-gray-500 italic">
                      This is the response from GET /protected endpoint
                    </p>
                  </div>
                ) : (
                  <p className="text-gray-600">No data available</p>
                )}
              </div>
            </div>

            {/* How it Works Section */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h3 className="font-bold text-blue-900 mb-3">✅ Authentication Flow</h3>
                <ul className="text-sm text-blue-800 space-y-2">
                  <li>→ Login with username & password</li>
                  <li>→ Backend validates credentials</li>
                  <li>→ JWT token returned</li>
                  <li>→ Token stored in sessionStorage</li>
                  <li>→ Access protected routes</li>
                </ul>
              </div>

              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6">
                <h3 className="font-bold text-indigo-900 mb-3">🔒 Security Features</h3>
                <ul className="text-sm text-indigo-800 space-y-2">
                  <li>→ JWT in sessionStorage (not cookie)</li>
                  <li>→ Auto-attach token to headers</li>
                  <li>→ Protected route component</li>
                  <li>→ Auto-redirect on 401</li>
                  <li>→ Logout clears session</li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
