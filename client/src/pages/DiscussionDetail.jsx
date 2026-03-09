import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

// Shared Components
import Layout from "../components/Layout";
import RightSidebar from "../components/RightSidebar";

const DiscussionDetail = () => {
  const { id } = useParams();
  const [discussion, setDiscussion] = useState(null);
  const [reply, setReply] = useState("");
  const [user, setUser] = useState("Guest User");

  const fetchDiscussion = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/discussions/${id}`);
      setDiscussion(res.data);
    } catch (err) {
      console.error("Failed to fetch discussion", err);
    }
  };

  useEffect(() => {
    fetchDiscussion();
  }, [id]);

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    try {
      await axios.post(`http://localhost:5000/api/discussions/${id}/replies`, {
        user,
        message: reply,
      });
      setReply("");
      fetchDiscussion(); 
    } catch (err) {
      console.error("Failed to add reply", err);
    }
  };

  if (!discussion) {
    return (
      <div className="flex h-screen items-center justify-center bg-white dark:bg-slate-950 text-slate-500 transition-colors duration-300">
        <p className="animate-pulse">Loading discussion detail...</p>
      </div>
    );
  }

  return (
    <Layout>
      <div className="flex w-full">
        
        {/* Main Content Column 
           'ml-64' pushes content past the fixed Left Sidebar
           'flex justify-center' centers the island card
        */}
        <div className="flex-grow ml-64 p-6 flex justify-center">
          
          {/* Main Card Container (The Centered Island) */}
          <div className="w-full max-w-5xl bg-white dark:bg-slate-900/50 backdrop-blur-sm rounded-xl shadow-sm border dark:border-slate-800 p-10 h-fit transition-colors duration-300">
            
            {/* Post Header */}
            <div className="mb-8">
              <Link to="/discussion" className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium mb-4 inline-block">
                ← Back to All Discussions
              </Link>
              <h1 className="text-4xl font-bold text-slate-900 dark:text-white leading-tight mt-2">
                {discussion.title}
              </h1>
              <div className="flex items-center gap-4 mt-6 text-sm text-slate-500 dark:text-slate-400 border-b dark:border-slate-800 pb-6">
                <span>started by <span className="text-blue-600 dark:text-blue-400 font-semibold">{discussion.user}</span></span>
                <span>•</span>
                <span>{discussion.views} views</span>
                <div className="flex gap-2 ml-auto">
                  {discussion.tags.map((tag, i) => (
                    <span key={i} className="bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs px-3 py-1 rounded-md font-bold uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Replies List */}
            <div className="mt-10">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-8">
                Replies ({discussion.replies.length})
              </h2>
              
              {discussion.replies.length > 0 ? (
                <div className="space-y-6">
                  {discussion.replies.map((r, index) => (
                    <div key={index} className="p-6 rounded-2xl bg-gray-50 dark:bg-slate-900/80 border dark:border-slate-800 transition-all hover:border-slate-300 dark:hover:border-slate-700">
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-bold text-blue-600 dark:text-blue-400">{r.user}</span>
                        <span className="text-xs text-slate-400 dark:text-slate-500">Reply #{index + 1}</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                        {r.message}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                  <p className="text-slate-400 dark:text-slate-500 text-lg">No replies yet. Start the conversation!</p>
                </div>
              )}
            </div>

            {/* Add Reply Form */}
            <form onSubmit={handleReplySubmit} className="mt-16 border-t dark:border-slate-800 pt-10">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Your Reply</h3>
              <textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Share your thoughts with the community..."
                className="w-full p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm text-lg"
                rows="6"
              />
              <div className="flex justify-end mt-6">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200 dark:hover:shadow-none transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  Post Your Reply
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Sidebar sits correctly next to Main */}
        <RightSidebar />
      </div>
    </Layout>
  );
};

export default DiscussionDetail;