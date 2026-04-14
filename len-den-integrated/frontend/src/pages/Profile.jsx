import React, { useState, useEffect, useCallback } from 'react';
import FrontNavbar from "../components/FrontNavbar";
import { useUser } from '../context/UserContext';
import { useLanguage } from '../context/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { Edit3, Save, X, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const Profile = () => {
  const { user, updateUser } = useUser();
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Theme colors - Emerald/Green
  const theme = {
    primary: "#10B981",
    primaryHover: "#059669",
    accent: "#34D399",
    bg: "from-emerald-50 via-white to-emerald-50",
    cardBg: "bg-white",
    text: "#1F2937",
    lightText: "#6B7280",
    border: "border-emerald-100",
  };

  const statColors = [
    { bg: "from-orange-400 to-orange-600", icon: "📊", label: "Trust Score" },
    { bg: "from-purple-400 to-purple-600", icon: "💼", label: "Transactions" },
    { bg: "from-blue-400 to-blue-600", icon: "📦", label: "Listings" },
    { bg: "from-pink-400 to-pink-600", icon: "🎯", label: "Bookings" },
  ];

  // Initialize editedUser when user data is available
  useEffect(() => {
    if (user && user.isLoggedIn !== false) {
      setEditedUser({ ...user });
      setIsLoading(false);
    }
  }, [user]);

  const handleEditClick = useCallback(() => {
    setIsEditing(true);
  }, []);

  const handleSaveChanges = useCallback(async () => {
    try {
      setError(null);
      await updateUser(editedUser);
      setIsEditing(false);
    } catch (err) {
      setError('Failed to save changes. Please try again.');
      console.error('Error saving changes:', err);
    }
  }, [editedUser, updateUser]);

  const handleCancelEdit = useCallback(() => {
    setEditedUser({ ...user });
    setIsEditing(false);
    setError(null);
  }, [user]);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setEditedUser(prev => ({
      ...prev,
      [name]: value
    }));
  }, []);

  // If editedUser is not initialized, show loading
  if (!editedUser) {
    return (
      <div className={`min-h-screen bg-gradient-to-br ${theme.bg}`}>
        <FrontNavbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-emerald-500 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600">Loading your profile...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme.bg}`}>
      <FrontNavbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24">
        {/* Welcome Section */}
        <div className={`${theme.cardBg} rounded-2xl shadow-lg p-8 mb-8 border ${theme.border} relative overflow-hidden`}>
          <div className="absolute -right-20 -top-20 w-40 h-40 bg-emerald-100 rounded-full opacity-50"></div>
          <div className="relative z-10">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Hi, {editedUser.name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-lg text-gray-600 mb-6">Welcome back to your dashboard</p>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <button
                onClick={() => navigate('/listings')}
                className="flex items-center justify-center space-x-2 px-4 py-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg transition-colors border border-emerald-200 font-medium"
              >
                <span>📋</span>
                <span>View Rentals</span>
              </button>
              <button
                onClick={() => navigate('/cart')}
                className="flex items-center justify-center space-x-2 px-4 py-3 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-colors border border-blue-200 font-medium"
              >
                <span>🛒</span>
                <span>My Cart</span>
              </button>
              <button
                onClick={() => navigate('/orders')}
                className="flex items-center justify-center space-x-2 px-4 py-3 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg transition-colors border border-purple-200 font-medium"
              >
                <span>📦</span>
                <span>My Orders</span>
              </button>
              <button
                onClick={handleEditClick}
                className="flex items-center justify-center space-x-2 px-4 py-3 bg-amber-50 hover:bg-amber-100 text-amber-700 rounded-lg transition-colors border border-amber-200 font-medium"
              >
                <Edit3 size={18} />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className={`${theme.cardBg} rounded-2xl shadow-lg p-6 border ${theme.border} hover:shadow-xl transition-all`}>
            <div className={`bg-gradient-to-br ${statColors[0].bg} rounded-xl p-4 mb-4 h-16 flex items-center justify-center text-3xl`}>
              {statColors[0].icon}
            </div>
            <p className="text-gray-600 text-sm mb-1">{statColors[0].label}</p>
            <p className="text-3xl font-bold text-gray-900">{editedUser.trustScore || 0}</p>
            <p className="text-xs text-gray-500 mt-2">★★★★★ Highly Trusted</p>
          </div>

          <div className={`${theme.cardBg} rounded-2xl shadow-lg p-6 border ${theme.border} hover:shadow-xl transition-all`}>
            <div className={`bg-gradient-to-br ${statColors[1].bg} rounded-xl p-4 mb-4 h-16 flex items-center justify-center text-3xl`}>
              {statColors[1].icon}
            </div>
            <p className="text-gray-600 text-sm mb-1">{statColors[1].label}</p>
            <p className="text-3xl font-bold text-gray-900">{editedUser.data?.transactions || 0}</p>
            <p className="text-xs text-gray-500 mt-2">Total transactions</p>
          </div>

          <div className={`${theme.cardBg} rounded-2xl shadow-lg p-6 border ${theme.border} hover:shadow-xl transition-all`}>
            <div className={`bg-gradient-to-br ${statColors[2].bg} rounded-xl p-4 mb-4 h-16 flex items-center justify-center text-3xl`}>
              {statColors[2].icon}
            </div>
            <p className="text-gray-600 text-sm mb-1">{statColors[2].label}</p>
            <p className="text-3xl font-bold text-gray-900">{editedUser.data?.listings || 0}</p>
            <p className="text-xs text-gray-500 mt-2">Active listings</p>
          </div>

          <div className={`${theme.cardBg} rounded-2xl shadow-lg p-6 border ${theme.border} hover:shadow-xl transition-all`}>
            <div className={`bg-gradient-to-br ${statColors[3].bg} rounded-xl p-4 mb-4 h-16 flex items-center justify-center text-3xl`}>
              {statColors[3].icon}
            </div>
            <p className="text-gray-600 text-sm mb-1">{statColors[3].label}</p>
            <p className="text-3xl font-bold text-gray-900">{editedUser.data?.bookings || 0}</p>
            <p className="text-xs text-gray-500 mt-2">Total bookings</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Info Section */}
          <div className={`lg:col-span-2 ${theme.cardBg} rounded-2xl shadow-lg p-8 border ${theme.border}`}>
            {isEditing ? (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Edit Profile</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={editedUser.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                    <input
                      type="text"
                      name="username"
                      value={editedUser.username}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={editedUser.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                    <input
                      type="text"
                      name="address"
                      value={editedUser.address}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                    <select
                      name="role"
                      value={editedUser.role}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="renter">Renter</option>
                      <option value="lender">Lender</option>
                    </select>
                    <p className="text-xs text-gray-500 mt-1">Renter: Borrow items | Lender: List items for rent</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                    <textarea
                      name="bio"
                      value={editedUser.bio}
                      onChange={handleInputChange}
                      rows="3"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  {error && <p className="text-red-500 text-sm">{error}</p>}

                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleCancelEdit}
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
                    >
                      <X size={18} />
                      <span>Cancel</span>
                    </button>
                    <button
                      onClick={handleSaveChanges}
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors font-medium"
                    >
                      <Save size={18} />
                      <span>Save Changes</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Profile Information</h2>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Full Name</p>
                      <p className="text-lg text-gray-900 font-semibold">{editedUser.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Username</p>
                      <p className="text-lg text-gray-900 font-semibold">{editedUser.username}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Email</p>
                      <p className="text-lg text-gray-900 font-semibold">{editedUser.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Role</p>
                      <p className="text-lg text-gray-900 font-semibold capitalize">{editedUser.role}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 font-medium">Address</p>
                    <p className="text-lg text-gray-900 font-semibold">{editedUser.address || 'Not provided'}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 font-medium">Bio</p>
                    <p className="text-lg text-gray-900 font-semibold">{editedUser.bio || 'No bio added'}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Member Since</p>
                      <p className="text-lg text-gray-900 font-semibold">{editedUser.memberSince}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Wallet Address</p>
                      <p className="text-sm text-gray-900 font-mono">{editedUser.walletAddress || 'Not connected'}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Side Panel - KYC & Ratings */}
          <div className="space-y-6">
            {/* KYC Status */}
            <div className={`${theme.cardBg} rounded-2xl shadow-lg p-6 border ${theme.border}`}>
              <h3 className="text-lg font-bold text-gray-900 mb-4">KYC Verification</h3>
              <div className="flex items-center justify-center mb-4">
                {editedUser.kyc?.status === 'verified' ? (
                  <CheckCircle size={48} className="text-green-500" />
                ) : editedUser.kyc?.status === 'pending' ? (
                  <Clock size={48} className="text-yellow-500" />
                ) : (
                  <AlertCircle size={48} className="text-orange-500" />
                )}
              </div>
              <p className="text-center font-bold text-gray-900 mb-2">
                {editedUser.kyc?.status === 'verified'
                  ? 'Verified'
                  : editedUser.kyc?.status === 'pending'
                  ? 'Pending Review'
                  : 'Not Submitted'}
              </p>
              <p className="text-center text-sm text-gray-600 mb-4">
                {editedUser.kyc?.status === 'verified'
                  ? 'Your identity has been verified'
                  : editedUser.kyc?.status === 'pending'
                  ? 'We are reviewing your documents'
                  : 'Submit your documents to increase trust'}
              </p>
              {editedUser.kyc?.status !== 'verified' && (
                <button
                  onClick={handleEditClick}
                  className="w-full px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors font-medium"
                >
                  Submit KYC
                </button>
              )}
            </div>

            {/* Ratings */}
            <div className={`${theme.cardBg} rounded-2xl shadow-lg p-6 border ${theme.border}`}>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Your Ratings</h3>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-gray-600">Average Rating</p>
                  <p className="text-2xl font-bold text-emerald-600">
                    {editedUser.ratings?.average || 0}/5
                  </p>
                </div>
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-lg ${
                        i < Math.round(editedUser.ratings?.average || 0)
                          ? 'text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-600">
                Based on {editedUser.ratings?.count || 0} reviews
              </p>
              <div className="mt-4 space-y-2">
                {editedUser.ratings?.distribution?.map((dist, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600 w-12">{dist.stars}★</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-emerald-500 h-2 rounded-full"
                        style={{ width: `${dist.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-8">{dist.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile; 