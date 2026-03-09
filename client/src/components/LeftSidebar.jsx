import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const LeftSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { name: "Home", emoji: "🏠", path: "/questions" },
    { name: "Questions", emoji: "❓", path: "/questions" },
    { name: "Tags", emoji: "🏷️", path: "/tags" },
    { name: "Challenges", emoji: "🎯", path: "/challenges" },
    { name: "Chat", emoji: "💬", path: "/chat" },
    { name: "Articles", emoji: "📚", path: "/articles" },
    { name: "Users", emoji: "👥", path: "/users" },
    { name: "Companies", emoji: "🏢", path: "/companies" },
    { name: "Discussion", emoji: "🗣️", path: "/discussion" },
    { name: "Feedback", emoji: "📝", path: "/feedback" },
  ];

  return (
    <aside className="w-64 flex-shrink-0 py-6 px-4 border-r dark:border-slate-800 bg-gray-50 dark:bg-slate-900 fixed top-20 left-0 h-[calc(100vh-5rem)] overflow-y-auto">
      <ul className="space-y-2 text-lg">
        {navItems.map((item) => (
          <li key={item.name}>
            <Link to={item.path} className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${location.pathname === item.path ? "bg-gray-200 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold" : "text-slate-700 dark:text-slate-400 hover:bg-gray-200 dark:hover:bg-slate-800"}`}>
              <span>{item.emoji}</span> {item.name}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 border-t dark:border-slate-800 pt-4">
        <Link to="/settings" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-400 hover:bg-gray-200 dark:hover:bg-slate-800">⚙️ Settings</Link>
      </div>
    </aside>
  );
};

export default LeftSidebar;