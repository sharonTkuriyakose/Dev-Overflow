import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// Shared Components
import Layout from "../components/Layout";

const AskQuestion = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title || !body || !tags) {
      setError("Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem('authToken'); // Get token for security
      await axios.post("http://localhost:5000/api/questions", 
        {
          title,
          body,
          tags: tags.split(" ").filter(t => t.trim() !== ""), // Clean empty tags
        },
        { headers: { Authorization: `Bearer ${token}` } } // Add auth header
      );

      navigate("/questions");
    } catch (err) {
      setError("Failed to post question. Please try again.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="flex w-full justify-center p-6">
        {/* Main Card Container */}
        <div className="w-full max-w-5xl bg-white/70 dark:bg-slate-900/50 backdrop-blur-sm rounded-2xl shadow-sm border dark:border-slate-800 p-10 transition-colors duration-300">
          
          <header className="mb-10">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
              Ask a Public Question
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Include all the information someone would need to answer your question.
            </p>
          </header>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-6 py-4 rounded-xl mb-8 animate-in fade-in duration-300">
              <span className="font-bold">Error:</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Title Section */}
            <div className="bg-gray-50/50 dark:bg-slate-800/30 p-6 rounded-xl border dark:border-slate-800">
              <label htmlFor="title" className="block text-xl font-bold text-slate-800 dark:text-white mb-1">
                Title
              </label>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 italic">
                Be specific and imagine you’re asking a question to another person.
              </p>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-4 rounded-xl border border-slate-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="e.g. Is there a React hook for managing state across components?"
              />
            </div>

            {/* Body Section */}
            <div className="bg-gray-50/50 dark:bg-slate-800/30 p-6 rounded-xl border dark:border-slate-800">
              <label htmlFor="body" className="block text-xl font-bold text-slate-800 dark:text-white mb-1">
                Body
              </label>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 italic">
                Explain your problem and what you've tried so far.
              </p>
              <textarea
                id="body"
                rows="10"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full p-4 rounded-xl border border-slate-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all min-h-[200px]"
                placeholder="Write your question details here..."
              />
            </div>

            {/* Tags Section */}
            <div className="bg-gray-50/50 dark:bg-slate-800/30 p-6 rounded-xl border dark:border-slate-800">
              <label htmlFor="tags" className="block text-xl font-bold text-slate-800 dark:text-white mb-1">
                Tags
              </label>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 italic">
                Add up to 5 tags to describe what your question is about (separate with space).
              </p>
              <input
                type="text"
                id="tags"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full p-4 rounded-xl border border-slate-200 dark:bg-slate-900 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="e.g. react javascript frontend"
              />
            </div>

            {/* Action Buttons */}
            <div className="pt-6 border-t dark:border-slate-800 flex justify-end gap-4">
              <button
                type="button"
                onClick={() => navigate("/questions")}
                className="px-8 py-4 rounded-xl font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-12 py-4 rounded-xl text-white font-bold text-lg shadow-lg transition-all ${
                  isSubmitting
                    ? "bg-slate-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98]"
                }`}
              >
                {isSubmitting ? "Posting..." : "Post Your Question"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default AskQuestion;