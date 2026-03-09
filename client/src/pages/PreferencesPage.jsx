import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const PreferencesPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/login');
  };

  return (
    <>
      {/* Header code is included in this file */}
      <header className="bg-white sticky top-0 z-20 border-b">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
             <Link to="/questions" className="flex-shrink-0 flex items-center gap-2">
                <span className="font-bold text-slate-800 text-lg">Dev<span className="font-normal">flow</span></span>
             </Link>
             <div className="flex items-center ml-4">
                <button className="bg-blue-100 text-blue-700 px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-200">Log in</button>
                <button className="ml-2 bg-blue-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700">Sign up</button>
             </div>
          </div>
        </nav>
      </header>

      <div className="container mx-auto flex">
        {/* Left Sidebar code is included in this file */}
        <aside className="w-48 flex-shrink-0 py-6 pr-4 hidden md:block">
          <ul className="text-sm space-y-1">
            <li><Link to="/questions" className="flex items-center px-3 py-2 rounded-lg text-slate-600 hover:bg-gray-100">Home</Link></li>
            <li><Link to="/questions" className="flex items-center px-3 py-2 rounded-lg text-slate-600 hover:bg-gray-100">Questions</Link></li>
            <li><Link to="/tags" className="flex items-center px-3 py-2 rounded-lg text-slate-600 hover:bg-gray-100">Tags</Link></li>
            <li><Link to="/users" className="flex items-center px-3 py-2 rounded-lg text-slate-600 hover:bg-gray-100">Users</Link></li>
            <li className="pt-4"></li>
            <li><Link to="/preferences" className="flex items-center px-3 py-2 rounded-lg bg-gray-200 text-slate-900 font-bold">Preferences</Link></li>
            <li><Link to="/settings" className="flex items-center px-3 py-2 rounded-lg text-slate-600 hover:bg-gray-100">Settings</Link></li>
            <li>
              <button onClick={handleLogout} className="w-full flex items-center px-3 py-2 rounded-lg text-slate-600 hover:bg-gray-100 text-left">
                Logout
              </button>
            </li>
          </ul>
        </aside>

        {/* Main content for THIS page */}
        <main className="flex-grow min-w-0 bg-white border-l border-r p-8">
          <h1 className="text-3xl font-bold text-slate-900">Preferences</h1>
          <p className="mt-4 text-slate-600">User preferences will be managed here.</p>
        </main>
      </div>
    </>
  );
};

export default PreferencesPage;