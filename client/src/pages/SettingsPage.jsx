import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from "../context/ThemeContext";
import axios from 'axios';
import Layout from "../components/Layout";

const SettingsPage = () => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('profile');
  const [isEditing, setIsEditing] = useState(false); 
  const [loading, setLoading] = useState(true);

  const [profileData, setProfileData] = useState({
    username: '',
    email: '',
    bio: ''
  });

  const [notifications, setNotifications] = useState({ newsletter: true, answers: true });

  // 1. FETCH LOGGED-IN DETAILS
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (!token) return navigate('/login');

        const res = await axios.get('http://localhost:5000/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        });

        setProfileData({
          username: res.data.username || '',
          email: res.data.email || '',
          bio: res.data.bio || ''
        });
      } catch (err) {
        if (err.response?.status === 401) navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [navigate]);

  // 2. SAVE CHANGES TO DATABASE
  const handleSaveProfile = async () => {
    try {
      const token = localStorage.getItem('authToken');
      await axios.put('http://localhost:5000/api/auth/update', 
        { username: profileData.username, bio: profileData.bio }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setIsEditing(false); 
      alert("Profile updated successfully!");
    } catch (err) {
      alert("Failed to update profile.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.clear();
    window.location.href = "/login";
  };

  if (loading) return <Layout><div className="p-10 text-slate-500">Loading profile...</div></Layout>;

  return (
    <Layout>
      <div className="flex w-full">
        <div className="flex-grow ml-64 p-6 flex justify-center">
          <div className="w-full max-w-5xl bg-white dark:bg-slate-900 border dark:border-slate-800 p-10 rounded-2xl shadow-sm h-fit transition-colors duration-300">
            
            <header className="mb-10 flex justify-between items-start">
              <div>
                <h1 className="text-4xl font-bold dark:text-white mb-2">Settings</h1>
                <p className="text-slate-500 dark:text-slate-400">Account details for <span className="font-bold text-blue-600">{profileData.username}</span></p>
              </div>
              <button onClick={handleLogout} className="bg-red-50 text-red-600 px-6 py-2 rounded-lg font-bold hover:bg-red-600 hover:text-white transition-all">Logout</button>
            </header>

            <div className="flex gap-8 border-b dark:border-slate-800 mb-10">
              {['profile', 'appearance', 'notifications'].map((tab) => (
                <button key={tab} onClick={() => { setActiveSection(tab); setIsEditing(false); }} className={`pb-4 text-lg font-bold capitalize transition-all ${activeSection === tab ? 'border-b-4 border-blue-600 text-blue-600' : 'text-slate-400'}`}>{tab}</button>
              ))}
            </div>

            {activeSection === 'profile' && (
              <div className="space-y-8 animate-in fade-in duration-300">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold dark:text-white">Profile Details</h3>
                  {!isEditing ? (
                    <button onClick={() => setIsEditing(true)} className="bg-blue-600 text-white px-5 py-2 rounded-lg font-bold">Edit Profile</button>
                  ) : (
                    <div className="flex gap-3">
                      <button onClick={() => setIsEditing(false)} className="text-slate-400 font-bold">Cancel</button>
                      <button onClick={handleSaveProfile} className="bg-green-600 text-white px-5 py-2 rounded-lg font-bold">Save Changes</button>
                    </div>
                  )}
                </div>

                <div className="grid gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Username</label>
                    {isEditing ? (
                      <input name="username" value={profileData.username} onChange={(e) => setProfileData({...profileData, username: e.target.value})} className="w-full p-4 rounded-xl border border-blue-500 dark:bg-slate-800 dark:text-white outline-none" />
                    ) : (
                      <p className="text-lg font-medium dark:text-slate-200 p-2 border-b dark:border-slate-800">{profileData.username}</p>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Email (Read Only)</label>
                    <p className="text-lg font-medium text-slate-400 p-2 border-b dark:border-slate-800">{profileData.email}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Appearance and Notifications sections remain functional */}
            {activeSection === 'appearance' && (
              <div className="grid grid-cols-2 gap-6">
                <button onClick={() => toggleTheme('light')} className={`p-10 border-2 rounded-2xl flex flex-col items-center gap-4 ${theme === 'light' ? 'border-blue-500 bg-blue-50' : 'dark:border-slate-800'}`}>
                  <span className="text-4xl">☀️</span><span className="font-bold dark:text-white">Light Mode</span>
                </button>
                <button onClick={() => toggleTheme('dark')} className={`p-10 border-2 rounded-2xl flex flex-col items-center gap-4 ${theme === 'dark' ? 'border-blue-500 bg-blue-900/20' : 'dark:border-slate-800'}`}>
                  <span className="text-4xl">🌙</span><span className="font-bold dark:text-white">Dark Mode</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SettingsPage;