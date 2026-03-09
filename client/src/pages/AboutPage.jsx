import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import RightSidebar from "../components/RightSidebar";

const AboutPage = () => {
  return (
    <Layout>
      <div className="flex w-full">
        
        {/* 1. Added 'ml-64': This pushes the content to the right, clearing the fixed Left Sidebar.
           2. 'flex-grow': Ensures this section fills all remaining space before the Right Sidebar.
           3. 'justify-center': Perfectly centers the card in that remaining space.
        */}
        <div className="flex-grow ml-64 p-6 flex justify-center">
          
          {/* Main Card */}
          <div className="w-full max-w-5xl bg-white/70 dark:bg-slate-900/50 backdrop-blur-sm rounded-xl shadow-sm space-y-16 mb-10 border dark:border-slate-800 p-10 h-fit">
            
            {/* Hero Section */}
            <section className="text-center">
              <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
                About Devflow
              </h1>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
                Devflow is a global developer community where knowledge meets collaboration. 
                We believe in empowering developers through open discussion, problem-solving, and 
                shared expertise that pushes the boundaries of technology.
              </p>
            </section>

            {/* Mission, Vision, Community */}
            <section className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "🌟 Our Mission",
                  text: "To empower developers with the knowledge, tools, and support they need to solve problems and grow their careers.",
                  bg: "bg-yellow-50 dark:bg-yellow-900/10",
                  titleCol: "text-slate-800 dark:text-yellow-500",
                  textCol: "text-slate-600 dark:text-slate-400"
                },
                {
                  title: "🚀 Our Vision",
                  text: "To become the most trusted and collaborative space for developers across the globe.",
                  bg: "bg-blue-50 dark:bg-blue-900/10",
                  titleCol: "text-slate-800 dark:text-blue-400",
                  textCol: "text-slate-600 dark:text-slate-400"
                },
                {
                  title: "🤝 Community Driven",
                  text: "Our platform thrives because of you—the community. Every question, answer, and article makes DevOverflow stronger.",
                  bg: "bg-green-50 dark:bg-green-900/10",
                  titleCol: "text-slate-800 dark:text-green-400",
                  textCol: "text-slate-600 dark:text-slate-400"
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`${item.bg} p-8 rounded-xl shadow-sm border dark:border-slate-800 transition-transform transform hover:scale-105 duration-300 ease-in-out`}
                >
                  <h2 className={`text-2xl font-semibold mb-3 ${item.titleCol}`}>
                    {item.title}
                  </h2>
                  <p className={item.textCol}>{item.text}</p>
                </div>
              ))}
            </section>

            {/* Core Values */}
            <section>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6 text-center">
                Our Core Values
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: "💡 Innovation", text: "We constantly embrace new technologies and creative solutions." },
                  { title: "🌍 Collaboration", text: "Building together, across borders and time zones." },
                  { title: "🔒 Transparency", text: "We believe in openness, honesty, and clarity in all things." },
                  { title: "📖 Knowledge Sharing", text: "Every solution adds value when shared with others." },
                  { title: "⚡ Growth", text: "We encourage developers to keep learning and evolving." },
                  { title: "❤️ Passion", text: "We love building things that make developers' lives better." },
                ].map((value, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-50 dark:bg-slate-800 p-6 rounded-lg shadow-sm border dark:border-slate-700 hover:shadow-md hover:scale-105 transition-all duration-300"
                  >
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">
                      {value.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">{value.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Timeline / Journey */}
            <section>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6 text-center">
                Our Journey
              </h2>
              <div className="space-y-6 max-w-2xl mx-auto">
                {[
                  { year: "2021", event: "Devflow was born with a small group of developers." },
                  { year: "2022", event: "We reached 10,000+ members and launched AI Assist." },
                  { year: "2023", event: "Expanded globally and introduced community-driven challenges." },
                  { year: "2024", event: "Surpassed 1M active users worldwide." },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg border dark:border-slate-700">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 min-w-[80px]">{item.year}</div>
                    <p className="text-slate-700 dark:text-slate-300 pt-1">{item.event}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Closing CTA */}
            <section className="bg-gradient-to-r from-blue-500 to-indigo-600 p-10 rounded-xl text-white shadow-lg text-center">
              <h2 className="text-3xl font-bold mb-4">🌍 Join the Movement</h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
                Devflow is built for developers, by developers. Together, we’re shaping the future of collaboration 
                and knowledge-sharing. Whether you’re here to ask questions, solve challenges, or share your expertise, 
                you are part of a growing global movement.
              </p>
              <Link
                to="/signup"
                className="bg-white text-blue-600 font-bold px-8 py-4 rounded-lg shadow-lg hover:bg-gray-100 transition-all transform hover:-translate-y-1 inline-block"
              >
                Get Started Today
              </Link>
            </section>
          </div>
        </div>

        {/* Right Sidebar (Fixed) */}
        <RightSidebar />
      </div>
    </Layout>
  );
};

export default AboutPage;