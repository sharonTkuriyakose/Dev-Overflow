import React, { useState } from "react";
import Layout from "../components/Layout";
import RightSidebar from "../components/RightSidebar";

// ----------------------------------------------------------------------
// 1. HELPER COMPONENT: GIVE FEEDBACK MODAL
// ----------------------------------------------------------------------
const GiveFeedbackModal = ({ isOpen, onClose, onSubmit }) => {
  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("Feature Request");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg p-8 animate-in zoom-in duration-300 transition-colors">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Share Your Feedback</h2>
          <button onClick={onClose} className="text-3xl text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">&times;</button>
        </div>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Feedback Title</label>
            <input 
              value={title} onChange={(e) => setTitle(e.target.value)}
              className="w-full p-4 rounded-xl border dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all" 
              placeholder="What can we improve?" 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Category</label>
            <select 
              value={tag} onChange={(e) => setTag(e.target.value)}
              className="w-full p-4 rounded-xl border dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all"
            >
              <option>Feature Request</option>
              <option>Bug Report</option>
              <option>UI Improvement</option>
              <option>Performance</option>
            </select>
          </div>
          <button 
            onClick={() => { onSubmit(title, tag); setTitle(""); onClose(); }}
            className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-100 dark:shadow-none"
          >
            Submit Feedback
          </button>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// 2. MAIN FEEDBACK PAGE
// ----------------------------------------------------------------------
const FeedbackPage = () => {
  const [activeFilter, setActiveFilter] = useState("Newest");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [feedbacks, setFeedbacks] = useState([
    { id: 1, title: "Add dark mode option for the whole site", tags: ["feature-request"], user: "David", votes: 32 },
    { id: 2, title: "Bug: Search not working on mobile devices", tags: ["bug"], user: "Emma", votes: 12 },
  ]);

  const handleNewFeedback = (title, tag) => {
    const newEntry = {
      id: feedbacks.length + 1,
      title,
      tags: [tag.toLowerCase().replace(" ", "-")],
      user: "You",
      votes: 0
    };
    setFeedbacks([newEntry, ...feedbacks]);
  };

  return (
    <Layout>
      <div className="flex w-full">
        
        {/* Main Content Column 
           'ml-64' clears the fixed sidebar
           'flex justify-center' centers the island card
        */}
        <div className="flex-grow ml-64 p-6 flex justify-center">
          
          {/* Main Card Container (The Island) */}
          <div className="w-full max-w-5xl bg-white dark:bg-slate-900/50 backdrop-blur-sm rounded-xl shadow-sm border dark:border-slate-800 p-10 h-fit transition-colors duration-300">
            
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl font-bold text-slate-900 dark:text-white">User Feedback</h1>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-orange-500 text-white px-6 py-3 rounded-md font-bold hover:bg-orange-600 transition-all shadow-md shadow-orange-100 dark:shadow-none"
              >
                Give Feedback
              </button>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 mb-8 border-b dark:border-slate-800 pb-4">
              {["Newest", "Top Voted"].map((f) => (
                <button 
                  key={f} onClick={() => setActiveFilter(f)}
                  className={`px-8 py-2 text-sm font-bold rounded-full transition-all ${
                    activeFilter === f 
                    ? "bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400" 
                    : "text-slate-500 hover:bg-gray-100 dark:hover:bg-slate-800"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Feedback List Section */}
            <div className="space-y-0 border-t dark:border-slate-800">
              {feedbacks.map((f) => (
                <div key={f.id} className="flex p-6 border-b dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-900/30 transition-all items-center">
                  
                  {/* Vote Count Box */}
                  <div className="w-24 flex flex-col items-center justify-center border rounded-xl py-3 px-2 border-slate-200 dark:border-slate-700 mr-8 flex-shrink-0 bg-white dark:bg-slate-800 shadow-sm transition-colors">
                    <span className="text-2xl font-bold text-slate-900 dark:text-white">{f.votes}</span>
                    <span className="text-xs text-slate-400 uppercase font-semibold tracking-wider">votes</span>
                  </div>

                  <div className="flex flex-col flex-grow">
                    <h2 className="text-xl text-blue-700 dark:text-blue-400 hover:underline font-bold cursor-pointer transition-colors">
                      {f.title}
                    </h2>
                    <div className="flex items-center gap-3 mt-4">
                      {f.tags.map(t => (
                        <span key={t} className="bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs px-4 py-1.5 rounded-lg font-bold uppercase tracking-wide">
                          {t}
                        </span>
                      ))}
                      <span className="text-xs text-slate-400 dark:text-slate-500 italic ml-2">
                        Suggested by <span className="font-semibold text-slate-600 dark:text-slate-400">{f.user}</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Shared Right Sidebar */}
        <RightSidebar />
      </div>

      <GiveFeedbackModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleNewFeedback} 
      />
    </Layout>
  );
};

export default FeedbackPage;