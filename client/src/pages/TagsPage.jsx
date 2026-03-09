import React from "react";
import Layout from "../components/Layout";
import RightSidebar from "../components/RightSidebar";

const TagsPage = () => {
  const tags = [
    { name: "JavaScript", description: "The language of the web", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", bg: "bg-yellow-50 dark:bg-yellow-900/10", wiki: "https://en.wikipedia.org/wiki/JavaScript", titleCol: "dark:text-yellow-500" },
    { name: "React", description: "A library for building UIs", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", bg: "bg-blue-50 dark:bg-blue-900/10", wiki: "https://en.wikipedia.org/wiki/React_(JavaScript_library)", titleCol: "dark:text-blue-400" },
    { name: "Node.js", description: "JavaScript runtime for servers", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", bg: "bg-green-50 dark:bg-green-900/10", wiki: "https://en.wikipedia.org/wiki/Node.js", titleCol: "dark:text-green-400" },
    { name: "Python", description: "Popular general-purpose language", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", bg: "bg-indigo-50 dark:bg-indigo-900/10", wiki: "https://en.wikipedia.org/wiki/Python_(programming_language)", titleCol: "dark:text-indigo-400" },
    { name: "CSS", description: "Styling for the web", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", bg: "bg-pink-50 dark:bg-pink-900/10", wiki: "https://en.wikipedia.org/wiki/CSS", titleCol: "dark:text-pink-400" },
    { name: "MongoDB", description: "NoSQL database for modern apps", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", bg: "bg-purple-50 dark:bg-purple-900/10", wiki: "https://en.wikipedia.org/wiki/MongoDB", titleCol: "dark:text-purple-400" },
  ];

  return (
    <Layout>
      <div className="flex w-full">
        
        {/* Main Content: Centers the card between sidebars */}
        <div className="flex-grow ml-64 p-6 flex justify-center">
          
          {/* Main Card Container */}
          <div className="w-full max-w-5xl bg-white/70 dark:bg-slate-900/50 backdrop-blur-sm rounded-xl shadow-sm space-y-16 mb-10 border dark:border-slate-800 p-10 h-fit">
            
            {/* Hero Section */}
            <section className="text-center">
              <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
                Explore Tags
              </h1>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
                Tags help organize questions by topic so developers can easily find and share knowledge.
              </p>
            </section>

            {/* Tags Grid */}
            <section className="grid md:grid-cols-3 gap-8">
              {tags.map((tag, idx) => (
                <a
                  key={idx}
                  href={tag.wiki}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${tag.bg} block p-8 rounded-xl shadow-sm border dark:border-slate-800 transition-transform transform hover:scale-105 hover:shadow-md duration-300 ease-in-out`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <img src={tag.logo} alt={tag.name} className="w-8 h-8" />
                    <h2 className={`text-2xl font-semibold text-slate-800 dark:text-white ${tag.titleCol}`}>
                      {tag.name}
                    </h2>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">{tag.description}</p>
                </a>
              ))}
            </section>

            {/* Closing Section */}
            <section className="bg-blue-600 dark:bg-blue-700 p-10 rounded-xl text-white shadow-lg text-center">
              <h2 className="text-3xl font-bold mb-4">Find the Right Tag</h2>
              <p className="text-lg max-w-2xl mx-auto opacity-90">
                Whether you're asking or answering, tags make it easier to connect with developers 
                who share your expertise and interests.
              </p>
            </section>
          </div>
        </div>

        {/* Right Sidebar */}
        <RightSidebar />
      </div>
    </Layout>
  );
};

export default TagsPage;