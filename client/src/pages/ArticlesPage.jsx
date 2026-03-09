import React from "react";
import Layout from "../components/Layout";
import RightSidebar from "../components/RightSidebar";

const ArticlesPage = () => {
  const articles = [
    {
      title: "Understanding React Hooks",
      description: "A deep dive into React hooks and how they simplify state management in functional components.",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcR5U16C8yXgBpl7-Bc7Itjx3_LRl425zINA&s",
      link: "https://www.google.com/search?q=Understanding+React+Hooks",
    },
    {
      title: "JavaScript ES2025 Features",
      description: "Explore the newest features coming to JavaScript and how to use them effectively in modern web development.",
      logo: "https://icon2.cleanpng.com/20180810/ekz/11448a7a96ee808a3cdbaf0df9570976.webp",
      link: "https://www.google.com/search?q=JavaScript+ES2025+Features",
    },
    {
      title: "Building Scalable APIs with Node.js",
      description: "Learn how to design and implement scalable RESTful APIs using Node.js and Express.",
      logo: "https://t3.ftcdn.net/jpg/05/97/37/46/360_F_597374605_tph8vB4RrkKvN2MT1gKeJUKerCR8LYu8.jpg",
      link: "https://www.google.com/search?q=Building+Scalable+APIs+with+Node.js",
    },
  ];

  return (
    <Layout>
      <div className="flex w-full">
        
        {/* Main Content Column 
           'ml-64' pushes content past the fixed Left Sidebar
           'flex justify-center' centers the island card
        */}
        <div className="flex-grow ml-64 p-6 flex justify-center">
          
          {/* Main Card Container (The Centered Island) */}
          <div className="w-full max-w-5xl bg-white/70 dark:bg-slate-900/50 backdrop-blur-sm rounded-xl shadow-sm space-y-16 mb-10 border dark:border-slate-800 p-10 h-fit">
            
            {/* Hero Section */}
            <section className="text-center">
              <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
                Articles
              </h1>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
                Explore insightful articles written by experienced developers, covering a wide range of technologies and best practices.
              </p>
            </section>

            {/* Articles List Section */}
            <section className="space-y-6">
              {articles.map((article, idx) => (
                <a
                  key={idx}
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="flex items-center gap-6 bg-purple-50 dark:bg-purple-900/10 p-6 rounded-xl shadow-sm border dark:border-slate-800 transition-all transform group-hover:scale-[1.02] group-hover:shadow-md duration-300 ease-in-out">
                    {/* Logo Section */}
                    <img
                      src={article.logo}
                      alt={article.title}
                      className="w-20 h-20 object-contain rounded bg-white dark:bg-slate-800 p-2 border dark:border-slate-700 shadow-sm"
                    />
                    <div>
                      {/* Title + Description */}
                      <h2 className="text-2xl font-bold text-slate-800 dark:text-purple-400">
                        {article.title}
                      </h2>
                      <p className="text-slate-600 dark:text-slate-300 mt-1">
                        {article.description}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </section>

            {/* Closing CTA Section */}
            <section className="bg-purple-600 dark:bg-purple-700 p-10 rounded-xl text-white shadow-lg text-center">
              <h2 className="text-3xl font-bold mb-4">Discover Articles</h2>
              <p className="text-lg max-w-2xl mx-auto opacity-90">
                Stay updated with the latest insights, tutorials, and knowledge shared by developers worldwide.
              </p>
            </section>
          </div>
        </div>

        {/* Right Sidebar - Remains fixed on the right */}
        <RightSidebar />
      </div>
    </Layout>
  );
};

export default ArticlesPage;