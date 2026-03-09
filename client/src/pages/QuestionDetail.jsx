import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Layout from "../components/Layout";
import RightSidebar from "../components/RightSidebar";

const QuestionDetail = () => {
  const { id } = useParams(); 
  const [question, setQuestion] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // New states for answering
  const [newAnswer, setNewAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchFullDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const qRes = await axios.get(`http://localhost:5000/api/questions/local/${id}`);
        setQuestion(qRes.data);

        if (!isNaN(id)) {
          const aRes = await axios.get(`https://api.stackexchange.com/2.3/questions/${id}/answers?order=desc&sort=votes&site=stackoverflow&filter=withbody`);
          setAnswers(aRes.data.items || []);
        }
      } catch (err) {
        setError("Could not load details. Please check if your server is running.");
      } finally {
        setLoading(false);
      }
    };
    fetchFullDetails();
  }, [id]);

  // Handle Answer Submission
  const handleAnswerSubmit = async (e) => {
    e.preventDefault();
    if (!newAnswer.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const token = localStorage.getItem("token"); // Assuming JWT storage
      
      // POST to your backend
      await axios.post(
        `http://localhost:5000/api/questions/${id}/answers`,
        { body: newAnswer },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Update local state to show the answer immediately
      const freshAnswer = {
        body: `<p>${newAnswer}</p>`,
        owner: { display_name: "You" },
        createdAt: new Date()
      };

      setAnswers([freshAnswer, ...answers]);
      setNewAnswer("");
      alert("Answer posted successfully!");
    } catch (err) {
      alert("Failed to post answer. Please ensure you are logged in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <Layout><div className="flex-grow ml-64 p-10 text-center dark:text-white">Loading Question Details...</div></Layout>;
  if (error) return <Layout><div className="flex-grow ml-64 p-10 text-center text-red-500 font-bold">{error}</div></Layout>;
  if (!question) return <Layout><div className="flex-grow ml-64 p-10 text-center">Question not found.</div></Layout>;

  return (
    <Layout>
      <div className="flex w-full">
        <div className="flex-grow ml-64 p-6 flex justify-center">
          <div className="w-full max-w-5xl bg-white dark:bg-slate-900 border dark:border-slate-800 p-10 rounded-2xl shadow-sm h-fit">
            
            <Link to="/questions" className="text-blue-600 font-bold mb-6 block hover:underline">← Back to Questions</Link>

            <h1 className="text-3xl font-bold dark:text-white mb-6 leading-tight" 
                dangerouslySetInnerHTML={{ __html: question.title }}></h1>
            
            <div className="flex gap-4 text-sm text-slate-500 mb-8 pb-4 border-b dark:border-slate-800">
              <span>👍 {question.score || 0} votes</span>
              <span>💬 {answers.length} answers</span>
              <span>👤 {question.owner?.display_name}</span>
            </div>

            <div className="prose dark:prose-invert mb-10 text-slate-700 dark:text-slate-300 max-w-none" 
                 dangerouslySetInnerHTML={{ __html: question.body }}></div>

            <div className="flex flex-wrap gap-2 mb-10">
              {question.tags?.map((tag) => (
                <span key={tag} className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold px-3 py-1 rounded uppercase">
                  {tag}
                </span>
              ))}
            </div>

            {/* Answer Posting Section */}
            <div className="mt-12 border-t dark:border-slate-800 pt-8">
              <h2 className="text-2xl font-bold dark:text-white mb-4">Your Answer</h2>
              <form onSubmit={handleAnswerSubmit}>
                <textarea
                  className="w-full h-40 p-4 rounded-xl border dark:border-slate-700 bg-gray-50 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none"
                  placeholder="Type your solution here..."
                  value={newAnswer}
                  onChange={(e) => setNewAnswer(e.target.value)}
                  disabled={isSubmitting}
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-4 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl transition-all disabled:bg-slate-400"
                >
                  {isSubmitting ? "Posting..." : "Post Your Answer"}
                </button>
              </form>
            </div>

            <div className="mt-16 border-t dark:border-slate-800 pt-10">
              <h2 className="text-2xl font-bold dark:text-white mb-8 border-b-2 border-orange-500 w-fit pb-2">Solutions</h2>
              <div className="space-y-6">
                {answers.length > 0 ? answers.map((ans, i) => (
                  <div key={i} className="p-8 rounded-2xl border bg-blue-50/20 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30">
                    <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: ans.body }} />
                    <div className="flex justify-end mt-4 text-xs text-slate-500 italic">
                      Answered by: {ans.owner?.display_name}
                    </div>
                  </div>
                )) : (
                  <p className="text-slate-500 italic">No answers available yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>
        <RightSidebar />
      </div>
    </Layout>
  );
};

export default QuestionDetail;