import React from "react";
import Layout from "../components/Layout";
import RightSidebar from "../components/RightSidebar";

const TeamsPage = () => {
  return (
    <Layout>
      {/* Container to handle the side-by-side alignment of Content and Right Sidebar */}
      <div className="flex w-full">
        
        {/* 1. 'ml-64': Pushes content right to clear the fixed Left Sidebar.
           2. 'flex-grow': Fills the remaining space.
           3. 'flex justify-center': Centers the main card in the available area.
        */}
        <div className="flex-grow ml-64 p-6 flex justify-center">
          
          {/* Main Card Container - Max width 5xl for a clean, centered look */}
          <div className="w-full max-w-5xl bg-white/70 dark:bg-slate-900/50 backdrop-blur-sm rounded-xl shadow-sm space-y-16 mb-10 border dark:border-slate-800 p-10 h-fit">
            
            {/* Hero Section */}
            <section className="text-center">
              <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
                Teams at Devflow
              </h1>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
                Work smarter, not harder. Devflow Teams brings your developers 
                together in a private space where knowledge sharing and problem-solving thrive.
              </p>
            </section>

            {/* Features Grid */}
            <section className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "🔒 Private Collaboration",
                  text: "Create a secure space for your team to ask and answer questions without distractions.",
                  bg: "bg-blue-50 dark:bg-blue-900/10",
                  titleCol: "text-slate-800 dark:text-blue-400"
                },
                {
                  title: "📂 Knowledge Base",
                  text: "Build a centralized knowledge base that grows with your team and preserves expertise.",
                  bg: "bg-green-50 dark:bg-green-900/10",
                  titleCol: "text-slate-800 dark:text-green-400"
                },
                {
                  title: "⚡ Productivity Boost",
                  text: "Reduce repeated questions, save time, and focus on building solutions faster.",
                  bg: "bg-yellow-50 dark:bg-yellow-900/10",
                  titleCol: "text-slate-800 dark:text-yellow-500"
                },
                {
                  title: "📊 Insights & Analytics",
                  text: "Track participation, identify subject matter experts, and understand team dynamics.",
                  bg: "bg-purple-50 dark:bg-purple-900/10",
                  titleCol: "text-slate-800 dark:text-purple-400"
                },
                {
                  title: "🌍 Remote Friendly",
                  text: "Perfect for distributed teams working across different time zones and locations.",
                  bg: "bg-pink-50 dark:bg-pink-900/10",
                  titleCol: "text-slate-800 dark:text-pink-400"
                },
                {
                  title: "🔗 Integrations",
                  text: "Connect with Slack, GitHub, and other tools to fit seamlessly into your existing workflow.",
                  bg: "bg-indigo-50 dark:bg-indigo-900/10",
                  titleCol: "text-slate-800 dark:text-indigo-400"
                },
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className={`${feature.bg} p-8 rounded-xl shadow-sm border dark:border-slate-800 transition-transform transform hover:scale-105 hover:shadow-md duration-300 ease-in-out`}
                >
                  <h2 className={`text-2xl font-semibold mb-3 ${feature.titleCol}`}>
                    {feature.title}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400">
                    {feature.text}
                  </p>
                </div>
              ))}
            </section>

            {/* Closing Section */}
            <section className="bg-blue-600 dark:bg-blue-700 p-10 rounded-xl text-white shadow-lg text-center">
              <h2 className="text-3xl font-bold mb-4">Empower Your Team</h2>
              <p className="text-lg max-w-2xl mx-auto opacity-90">
                Devflow Teams is the ultimate way to collaborate, solve problems faster, 
                and retain valuable knowledge within your organization. Build a stronger, 
                smarter team today.
              </p>
            </section>
          </div>
        </div>

        {/* Right Sidebar - Remains fixed on the right side of the layout */}
        <RightSidebar />
      </div>
    </Layout>
  );
};

export default TeamsPage;