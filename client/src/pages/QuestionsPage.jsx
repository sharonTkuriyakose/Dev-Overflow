import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom"; // Added useSearchParams
import axios from "axios";

// Components
import Layout from "../components/Layout";
import RightSidebar from "../components/RightSidebar";

// --- Helper Components ---
const QuestionItem = ({ question }) => {
  const questionId = question._id || question.question_id;

  return (
    <div className="flex p-4 border-b dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-900/50 transition-colors animate-in fade-in duration-300">
      <div className="flex flex-col items-end text-sm text-slate-500 dark:text-slate-400 w-36 flex-shrink-0 pr-4">
        <span className="font-medium text-slate-700 dark:text-slate-300">👍 {question.score || 0} votes</span>
        <span className={`my-1 px-2 py-0.5 rounded border ${question.answer_count > 0 ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800' : 'border-transparent text-slate-500'}`}>
          💬 {question.answer_count || 0} answers
        </span>
        <span>👀 {question.view_count || 0} views</span>
      </div>
      <div className="flex flex-col flex-grow">
        <Link to={`/questions/${questionId}`} className="mb-1">
          <h2 className="text-lg text-blue-700 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 font-medium leading-tight" dangerouslySetInnerHTML={{ __html: question.title }}></h2>
        </Link>
        <div className="flex flex-wrap gap-2 my-2">
          {question.tags?.map((tag) => (
            <span key={tag} className="bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-[11px] font-bold uppercase tracking-tighter px-2 py-0.5 rounded hover:bg-blue-200 dark:hover:bg-blue-900/40 cursor-pointer transition-colors">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex justify-end items-center text-xs text-slate-500 dark:text-slate-400 mt-1 italic">
          <span>asked by&nbsp;</span>
          <span className="text-blue-700 dark:text-blue-400 font-bold not-italic hover:underline" dangerouslySetInnerHTML={{ __html: question.owner?.display_name || "Community Member" }} />
          {question._id && <span className="ml-2 text-[9px] bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400 px-1.5 py-0.5 rounded-full font-black uppercase">Local</span>}
        </div>
      </div>
    </div>
  );
};

// --- Filter Modal ---
const FilterModal = ({ isOpen, onClose, onSelectTag }) => {
  if (!isOpen) return null;
  const popularTags = ["javascript", "python", "react", "java", "html", "mongodb", "express"];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-8 w-full max-w-md transform transition-all scale-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">Filter Category</h2>
          <button onClick={onClose} className="text-3xl text-slate-400 hover:text-red-500 transition-colors">&times;</button>
        </div>
        <div className="flex flex-wrap gap-3">
          {popularTags.map((tag) => (
            <button key={tag} onClick={() => { onSelectTag(tag); onClose(); }} className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-black uppercase px-4 py-2 rounded-lg hover:bg-blue-500 hover:text-white transition-all">
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Main Page Component ---
const QuestionsPage = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeFilter, setActiveFilter] = useState("Newest");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTag, setActiveTag] = useState(null);

  // Use URL search parameters from the top bar
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("q") || ""; // Reads "q" parameter from top bar URL

  const fetchQuestions = async (filter, tag, search = "") => {
    try {
      setLoading(true);
      setError("");
      
      // 1. Fetch appropriate matches from MongoDB
      let localUrl = `http://localhost:5000/api/questions?filter=${filter.toLowerCase()}`;
      if (tag) localUrl += `&tag=${tag}`;
      if (search) localUrl += `&search=${encodeURIComponent(search)}`;
      
      const localRes = await axios.get(localUrl);
      const localItems = localRes.data.items || [];

      // 2. Fetch appropriate matches from Stack Overflow API
      let apiURL = `https://api.stackexchange.com/2.3/questions?order=desc&sort=creation&site=stackoverflow&filter=withbody`;
      if (search) {
        apiURL = `https://api.stackexchange.com/2.3/search/advanced?q=${encodeURIComponent(search)}&order=desc&sort=relevance&site=stackoverflow&filter=withbody`;
      } else if (tag) {
        apiURL += `&tagged=${encodeURIComponent(tag)}`;
      }

      const apiRes = await axios.get(apiURL);
      const apiItems = apiRes.data.items || [];

      setQuestions([...localItems, ...apiItems]);
    } catch (err) {
      setError("Sync failed. Check if server is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  // Trigger re-fetch when URL search query, tag, or filter changes
  useEffect(() => { 
    fetchQuestions(activeFilter, activeTag, searchQuery); 
  }, [activeFilter, activeTag, searchQuery]);

  return (
    <Layout>
      <main className="flex-grow ml-64 bg-white dark:bg-slate-950 transition-colors duration-300 w-full min-h-screen">
        <div className="p-8 max-w-6xl mx-auto">
          {/* Header Section (Search Bar Removed) */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10">
            <div>
              <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase">
                {searchQuery ? `RESULTS FOR: "${searchQuery}"` : (activeTag ? `TAGGED: ${activeTag}` : "ALL DISCUSSIONS")}
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                Displaying community and expert solutions.
              </p>
            </div>
            
            <Link to="/ask-question" className="bg-orange-500 text-white px-6 py-3 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-orange-600 shadow-lg active:scale-95 transition-all">
              Ask Now
            </Link>
          </div>

          {/* Filters Section */}
          <div className="flex items-center gap-3 mb-8 border-b dark:border-slate-800 pb-6 overflow-x-auto no-scrollbar">
            {["Newest", "Active", "Unanswered"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)} 
                className={`px-6 py-2 text-xs font-black uppercase tracking-widest rounded-lg transition-all ${
                  activeFilter === filter
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "text-slate-500 hover:bg-gray-100 dark:hover:bg-slate-800"
                }`}
              >
                {filter}
              </button>
            ))}
            {activeTag && (
              <div className="flex items-center gap-2 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-black px-4 py-2 rounded-lg ml-2">
                <span>{activeTag.toUpperCase()}</span>
                <button onClick={() => setActiveTag(null)} className="ml-1 hover:text-red-500">&times;</button>
              </div>
            )}
            <button onClick={() => setIsModalOpen(true)} className="ml-auto flex items-center gap-2 border-2 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 px-5 py-2 rounded-lg text-xs font-black uppercase hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
              <span>Filter</span> <span>▼</span>
            </button>
          </div>

          {/* Content Section */}
          {loading && <div className="p-20 text-center text-slate-400 dark:text-slate-500 animate-pulse font-black uppercase tracking-widest">Searching Knowledge Hub...</div>}
          {error && <div className="p-10 text-center text-red-500 font-black bg-red-50 dark:bg-red-900/10 rounded-2xl border-2 border-red-100 dark:border-red-900/30">{error}</div>}
          
          {!loading && !error && questions.length === 0 && (
            <div className="p-20 text-center text-slate-400 bg-gray-50 dark:bg-slate-900/50 rounded-3xl border-2 border-dashed dark:border-slate-800">
              <p className="text-xl font-bold mb-4">No results found for your search.</p>
              <button onClick={() => {setActiveFilter("Newest"); setActiveTag(null);}} className="text-blue-600 dark:text-blue-400 font-black uppercase text-sm hover:underline">Clear Filters</button>
            </div>
          )}

          {!loading && !error && (
            <div className="bg-white dark:bg-slate-900/30 rounded-3xl overflow-hidden border dark:border-slate-800">
              {questions.map((q) => (
                <QuestionItem key={q._id || q.question_id} question={q} />
              ))}
            </div>
          )}
        </div>
      </main>

      <RightSidebar />
      <FilterModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSelectTag={(tag) => { setActiveTag(tag); setActiveFilter("Newest"); }} />
    </Layout>
  );
};

export default QuestionsPage;