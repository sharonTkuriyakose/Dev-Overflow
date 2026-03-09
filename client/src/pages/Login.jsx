import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError('');
    // Clear fields when switching modes
    setUsername('');
    setEmail('');
    setPassword('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    // ✅ SECURITY FIX: Clear existing tokens before a new login attempt
    localStorage.removeItem('authToken');

    const url = isLogin 
      ? 'http://localhost:5000/api/auth/login' 
      : 'http://localhost:5000/api/auth/register';

    const payload = isLogin 
      ? { email, password } 
      : { username, email, password };

    try {
      const { data } = await axios.post(url, payload);
      
      if (isLogin) {
        // ✅ VALIDATION: Only store the token if the request was successful
        if (data.token) {
          localStorage.setItem('authToken', data.token);
          navigate('/questions');
        } else {
          setError("Server did not return an authentication token.");
        }
      } else {
        alert('Registration successful! Please log in.');
        setIsLogin(true);
      }

    } catch (err) {
      // ✅ FEEDBACK: Specific error messages help debug credential issues
      setError(err.response?.data?.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-950 px-4">
      <div className="bg-slate-900 border border-slate-800 p-10 rounded-2xl shadow-2xl w-full max-w-md transition-all duration-300">
        
        {/* Logo/Brand Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
             <img 
                src="https://media.istockphoto.com/id/2169662955/photo/question-mark-and-lamp-bulb-brainstorm-and-ideas-3d-rendering.jpg?s=612x612&w=0&k=20&c=0jZPJAUxfEWN94zkpZjr4SWMiS73KQ3H0-WMXLPDMJ8=" 
                alt="Logo" className="h-10 w-10 rounded-lg" 
              />
            <span className="text-2xl font-bold text-white tracking-tight">
              Dev<span className="text-slate-500 font-normal">flow</span>
            </span>
          </Link>
          <h2 className="text-3xl font-extrabold text-white">
            {isLogin ? 'Welcome Back' : 'Join Community'}
          </h2>
          <p className="text-slate-400 mt-2">
            {isLogin ? 'Enter your details to log in' : 'Create an account to start contributing'}
          </p>
        </div>
        
        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl mb-6 text-center text-sm font-medium animate-in fade-in zoom-in duration-300">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="block text-slate-400 text-sm font-bold mb-2 uppercase tracking-wider" htmlFor="username">Username</label>
              <input
                className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                type="text" id="username" placeholder="johndoe" value={username} onChange={(e) => setUsername(e.target.value)} required
              />
            </div>
          )}

          <div>
            <label className="block text-slate-400 text-sm font-bold mb-2 uppercase tracking-wider" htmlFor="email">Email Address</label>
            <input
              className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
              type="email" id="email" placeholder="name@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required
            />
          </div>
          
          <div>
            <label className="block text-slate-400 text-sm font-bold mb-2 uppercase tracking-wider" htmlFor="password">Password</label>
            <input
              className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
              type="password" id="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required
            />
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-blue-900/40 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Processing...
              </span>
            ) : (
              isLogin ? 'Login' : 'Create Account'
            )}
          </button>
        </form>

        <div className="text-center mt-8">
          <p className="text-slate-400">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button 
              onClick={toggleMode} 
              className="text-blue-500 hover:text-blue-400 font-bold ml-2 transition-colors underline underline-offset-4"
            >
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;