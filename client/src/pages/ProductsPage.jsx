import React from "react";
import Layout from "../components/Layout";
import RightSidebar from "../components/RightSidebar";

const ProductsPage = () => {
  return (
    <Layout>
      <div className="flex w-full">
        
        {/* 1. Added 'ml-64': Pushes content right to clear the Left Sidebar
           2. 'justify-center': Centers the card in the middle of the screen
        */}
        <div className="flex-grow ml-64 p-6 flex justify-center">
          
          {/* Main Card Container */}
          <div className="w-full max-w-5xl bg-white/70 dark:bg-slate-900/50 backdrop-blur-sm rounded-xl shadow-sm space-y-16 mb-10 border dark:border-slate-800 p-10 h-fit">
            
            {/* Hero Section */}
            <section className="text-center">
              <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
                Our Products
              </h1>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
                Explore the suite of Devflow products built to support developers at every stage 
                of their journey—from asking questions to building real-world projects.
              </p>
            </section>

            {/* Product Grid */}
            <section className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "💬 Q&A Hub",
                  text: "Ask questions, get expert answers, and learn collaboratively with developers around the globe.",
                  bg: "bg-blue-50 dark:bg-blue-900/10",
                  titleCol: "text-slate-800 dark:text-blue-400"
                },
                {
                  title: "🤖 AI Assist",
                  text: "Get instant AI-powered suggestions to solve your coding problems faster.",
                  bg: "bg-green-50 dark:bg-green-900/10",
                  titleCol: "text-slate-800 dark:text-green-400"
                },
                {
                  title: "🎯 Coding Challenges",
                  text: "Sharpen your skills with real-world coding challenges and improve problem-solving.",
                  bg: "bg-yellow-50 dark:bg-yellow-900/10",
                  titleCol: "text-slate-800 dark:text-yellow-500"
                },
                {
                  title: "🏷️ Tag Explorer",
                  text: "Browse trending topics, discover new technologies, and stay up to date.",
                  bg: "bg-purple-50 dark:bg-purple-900/10",
                  titleCol: "text-slate-800 dark:text-purple-400"
                },
                {
                  title: "📚 Articles",
                  text: "Read in-depth articles written by experts and community members.",
                  bg: "bg-pink-50 dark:bg-pink-900/10",
                  titleCol: "text-slate-800 dark:text-pink-400"
                },
                {
                  title: "👥 Teams",
                  text: "Collaborate with your peers and manage knowledge sharing within teams.",
                  bg: "bg-indigo-50 dark:bg-indigo-900/10",
                  titleCol: "text-slate-800 dark:text-indigo-400"
                },
              ].map((product, idx) => (
                <div
                  key={idx}
                  className={`${product.bg} p-8 rounded-xl shadow-sm border dark:border-slate-800 transition-transform transform hover:scale-105 hover:shadow-md duration-300 ease-in-out`}
                >
                  <h2 className={`text-2xl font-semibold mb-3 ${product.titleCol}`}>
                    {product.title}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400">{product.text}</p>
                </div>
              ))}
            </section>

            {/* Closing Section */}
            <section className="bg-blue-600 dark:bg-blue-700 p-10 rounded-xl text-white shadow-lg text-center">
              <h2 className="text-3xl font-bold mb-4">Start Exploring</h2>
              <p className="text-lg max-w-2xl mx-auto opacity-90">
                Each product is designed to make developers’ lives easier and more productive. 
                Dive into Devflow today and see how our tools can accelerate your learning 
                and collaboration.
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

export default ProductsPage;