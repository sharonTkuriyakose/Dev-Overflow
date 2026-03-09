import React from "react";
import Layout from "../components/Layout";
import RightSidebar from "../components/RightSidebar";

const CompaniesPage = () => {
  const companies = [
    {
      name: "Google",
      description: "Organizing the world’s information and making it universally accessible and useful.",
      logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      link: "https://en.wikipedia.org/wiki/Google",
    },
    {
      name: "Microsoft",
      description: "Building software, cloud, and productivity tools for everyone.",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      link: "https://en.wikipedia.org/wiki/Microsoft",
    },
    {
      name: "Amazon",
      description: "Leader in e-commerce and cloud services with AWS.",
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
      link: "https://en.wikipedia.org/wiki/Amazon_(company)",
    },
  ];

  return (
    <Layout>
      <div className="flex w-full">
        
        {/* Main Content Column 
           'ml-64' pushes content past the fixed Left Sidebar
           'flex justify-center' centers the island card within the remaining space
        */}
        <div className="flex-grow ml-64 p-6 flex justify-center">
          
          {/* Main Card Container (The Centered Island) */}
          <div className="w-full max-w-5xl bg-white/70 dark:bg-slate-900/50 backdrop-blur-sm rounded-xl shadow-sm space-y-16 mb-10 border dark:border-slate-800 p-10 h-fit">
            
            {/* Hero Section */}
            <section className="text-center">
              <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
                Companies
              </h1>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
                Explore top companies shaping the future of technology. Learn
                about their mission, culture, and the tech stacks that power
                their innovations.
              </p>
            </section>

            {/* Companies List Section */}
            <section className="space-y-6">
              {companies.map((company, idx) => (
                <a
                  key={idx}
                  href={company.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="flex items-center gap-6 bg-blue-50 dark:bg-blue-900/10 p-6 rounded-xl shadow-sm border dark:border-slate-800 transition-all transform group-hover:scale-[1.02] group-hover:shadow-md duration-300 ease-in-out cursor-pointer">
                    {/* Logo Section */}
                    <div className="w-20 h-20 flex-shrink-0 bg-white dark:bg-slate-800 rounded p-2 border dark:border-slate-700 flex items-center justify-center shadow-sm">
                      <img
                        src={company.logo}
                        alt={company.name}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <div>
                      {/* Name + Description */}
                      <h2 className="text-2xl font-bold text-slate-800 dark:text-blue-400">
                        {company.name}
                      </h2>
                      <p className="text-slate-600 dark:text-slate-300 mt-1">
                        {company.description}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </section>

            {/* Closing CTA Section */}
            <section className="bg-blue-600 dark:bg-blue-700 p-10 rounded-xl text-white shadow-lg text-center">
              <h2 className="text-3xl font-bold mb-4">Discover Companies</h2>
              <p className="text-lg max-w-2xl mx-auto opacity-90">
                Stay updated with the companies leading in innovation and
                offering amazing opportunities for developers like you.
              </p>
            </section>
          </div>
        </div>

        {/* Right Sidebar - Remains fixed on the right of the layout */}
        <RightSidebar />
      </div>
    </Layout>
  );
};

export default CompaniesPage;