import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

// Shared Components
import Layout from "../components/Layout";
import RightSidebar from "../components/RightSidebar";

// --- Discussion Modal Component ---
const StartDiscussionModal = ({ isOpen, onClose, onSubmit }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tag, setTag] = useState("General");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg p-8 animate-in zoom-in duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Start a Discussion</h2>
          <button onClick={onClose} className="text-3xl text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">&times;</button>
        </div>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wide">Topic Title</label>
            <input 
              value={title} onChange={(e) => setTitle(e.target.value)}
              className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
              placeholder="What's on your mind?" 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wide">Detailed Explanation</label>
            <textarea 
              value={description} onChange={(e) => setDescription(e.target.value)}
              className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none h-32 transition-all" 
              placeholder="Provide more context..." 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wide">Category</label>
            <select 
              value={tag} onChange={(e) => setTag(e.target.value)}
              className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            >
              <option>General</option>
              <option>Frontend</option>
              <option>Backend</option>
              <option>DevOps</option>
              <option>UI/UX Design</option>
            </select>
          </div>
          <button 
            onClick={() => { onSubmit(title, description, tag); setTitle(""); setDescription(""); onClose(); }}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg"
          >
            Post Discussion
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main Discussion Page ---
const Discussion = () => {
  const [activeFilter, setActiveFilter] = useState("Newest");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [discussions, setDiscussions] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- API FETCH LOGIC ---
  const fetchDiscussions = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/discussions");
      
      console.log("API Response:", res.data); // 👈 Check your browser console to see what arrives!

      // Handles common MERN backend response patterns
      const fetchedData = res.data.items || res.data.discussions || res.data;
      
      if (Array.isArray(fetchedData)) {
        setDiscussions(fetchedData);
      } else {
        setDiscussions([]);
      }
    } catch (err) {
      console.error("Failed to fetch discussions:", err);
      setDiscussions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDiscussions();
  }, []);

  const handleNewDiscussion = async (title, description, tag) => {
    try {
      await axios.post("http://localhost:5000/api/discussions", {
        title,
        description,
        tags: [tag.toLowerCase()],
        user: "You"
      });
      fetchDiscussions(); 
    } catch (err) {
      console.error("Failed to create discussion", err);
    }
  };

  return (
    <Layout>
      <div className="flex w-full">
        
        {/* Main Content Column */}
        <div className="flex-grow ml-64 p-6 flex justify-center">
          
          {/* Main Card Container */}
          <div className="w-full max-w-5xl bg-white dark:bg-slate-900/50 backdrop-blur-sm rounded-xl shadow-sm border dark:border-slate-800 p-10 h-fit transition-colors duration-300">
            
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">Community Discussions</h1>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-600 transition-all shadow-md"
              >
                Start Discussion
              </button>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-3 mb-10 border-b dark:border-slate-800 pb-5">
              {["Newest", "Top Voted", "Most Discussed"].map((f) => (
                <button 
                  key={f} onClick={() => setActiveFilter(f)}
                  className={`px-6 py-2.5 text-sm font-bold rounded-full transition-all ${
                    activeFilter === f 
                    ? "bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400" 
                    : "text-slate-500 hover:bg-gray-100 dark:hover:bg-slate-800"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Content Area */}
            {loading ? (
              <div className="p-20 text-center dark:text-slate-400 animate-pulse text-lg font-medium">
                Loading community topics...
              </div>
            ) : (
              <div className="space-y-0 border-t dark:border-slate-800">
                {discussions.length > 0 ? (
                  discussions.map((d) => (
                    <div key={d._id || d.id} className="flex p-8 border-b dark:border-slate-800 hover:bg-gray-50/50 dark:hover:bg-slate-800/30 transition-all items-center">
                      
                      {/* Replies/Views Stats */}
                      <div className="w-32 flex flex-col items-end justify-center text-sm text-slate-500 dark:text-slate-400 pr-10 flex-shrink-0">
                        <span className="font-bold text-slate-700 dark:text-slate-200 text-base">💬 {d.replies?.length || 0}</span>
                        <span className="text-xs uppercase tracking-tighter">replies</span>
                        <span className="mt-2 text-xs">👀 {d.views || 0} views</span>
                      </div>
                      
                      {/* Discussion Content */}
                      <div className="flex flex-col flex-grow">
                        <Link 
                          to={`/discussion/${d._id || d.id}`} 
                          className="text-2xl text-blue-700 dark:text-blue-400 hover:underline font-bold transition-colors leading-tight"
                        >
                          {d.title}
                        </Link>
                        <div className="flex items-center gap-3 mt-4">
                          {d.tags?.map(t => (
                            <span key={t} className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-xs px-3 py-1 rounded-md font-bold uppercase tracking-widest border dark:border-blue-900/50">
                              {t}
                            </span>
                          ))}
                          <span className="text-xs text-slate-400 dark:text-slate-500 italic ml-auto">
                            Started by <span className="font-bold not-italic text-slate-600 dark:text-slate-400">{d.user || "Anonymous"}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-20 text-center text-slate-500 dark:text-slate-400 border border-dashed dark:border-slate-800 rounded-xl mt-4">
                    <p className="text-xl font-medium">No discussions found in database.</p>
                    <p className="text-sm mt-2">Try adding a new one using the button above!</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <RightSidebar />
      </div>

      <StartDiscussionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleNewDiscussion} 
      />
    </Layout>
  );
};

export default Discussion;