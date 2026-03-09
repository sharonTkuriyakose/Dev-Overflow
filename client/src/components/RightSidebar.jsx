import React from "react";

const RightSidebar = () => (
  <aside className="w-80 flex-shrink-0 p-6 border-l dark:border-slate-800 bg-white dark:bg-slate-950 hidden lg:block transition-colors duration-300">
    <div className="bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-900/30 rounded-lg p-4 mb-4">
      <h3 className="font-bold text-sm text-slate-800 dark:text-orange-500 mb-2">The Overflow Blog</h3>
      <ul className="list-disc list-inside text-sm text-slate-600 dark:text-slate-400">
        <li>Example blog 1</li>
        <li>Example blog 2</li>
      </ul>
    </div>
    <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900/30 rounded-lg p-4">
      <h3 className="font-bold text-sm text-slate-800 dark:text-yellow-500 mb-2">Featured on Meta</h3>
      <ul className="list-disc list-inside text-sm text-slate-600 dark:text-slate-400">
        <li>Policy change update</li>
        <li>Community discussion</li>
      </ul>
    </div>
  </aside>
);

export default RightSidebar;