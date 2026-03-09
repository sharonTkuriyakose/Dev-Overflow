import React from "react";
import Layout from "../components/Layout";
import RightSidebar from "../components/RightSidebar";

const ChallengesPage = () => {
  const challenges = [
    {
      title: "Array Manipulation",
      description: "Solve problems involving arrays, sorting, and searching algorithms.",
      icon: "https://cdn-icons-png.flaticon.com/512/1041/1041916.png",
    },
    {
      title: "String Parsing",
      description: "Practice string operations, regex, and text processing challenges.",
      icon: "https://cdn-icons-png.flaticon.com/512/1041/1041920.png",
    },
    {
      title: "Algorithm Optimization",
      description: "Optimize algorithms for time and space complexity in coding problems.",
      icon: "https://cdn-icons-png.flaticon.com/512/1041/1041930.png",
    },
  ];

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
                Challenges
              </h1>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
                Improve your coding skills by solving challenges across different topics and difficulty levels.
              </p>
            </section>

            {/* Challenges List Section */}
            <section className="space-y-6">
              {challenges.map((challenge, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-6 bg-purple-50 dark:bg-purple-900/10 p-6 rounded-xl shadow-sm border dark:border-slate-800 transition-transform transform hover:scale-105 hover:shadow-md duration-300 ease-in-out"
                >
                  {/* Icon Section */}
                  <img
                    src={challenge.icon}
                    alt={challenge.title}
                    className="w-20 h-20 object-contain rounded bg-white dark:bg-slate-800 p-2 border dark:border-slate-700"
                  />
                  <div>
                    {/* Title + Description */}
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-purple-400">
                      {challenge.title}
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">
                      {challenge.description}
                    </p>
                  </div>
                </div>
              ))}
            </section>

            {/* Closing CTA Section */}
            <section className="bg-purple-600 dark:bg-purple-700 p-10 rounded-xl text-white shadow-lg text-center">
              <h2 className="text-3xl font-bold mb-4">Take on Challenges</h2>
              <p className="text-lg max-w-2xl mx-auto opacity-90">
                Sharpen your skills, compete with peers, and become a better developer by completing coding challenges.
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

export default ChallengesPage;