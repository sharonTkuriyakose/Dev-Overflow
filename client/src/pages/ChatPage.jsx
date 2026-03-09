import React from "react";
import Layout from "../components/Layout";
import RightSidebar from "../components/RightSidebar";

const ChatPage = () => {
  const chats = [
    {
      user: "Sundar Pichai",
      message: "Hi everyone! Can anyone help me with React hooks?",
      avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8mZST2W6skQ_tc41EMVzuLc8nHjCEd9IDLA&s",
      wiki: "https://en.wikipedia.org/wiki/Sundar_Pichai",
    },
    {
      user: "Elon Musk",
      message: "Sure, Alice! Use `useState` and `useEffect` for managing state and side effects.",
      avatar: "https://upload.wikimedia.org/wikipedia/commons/f/f4/USAFA_Hosts_Elon_Musk_%28Image_1_of_17%29_%28cropped%29.jpg",
      wiki: "https://en.wikipedia.org/wiki/Elon_Musk",
    },
    {
      user: "Mark Zuckerberg",
      message: "Also check `useReducer` if your state is complex.",
      avatar: "https://bloximages.chicago2.vip.townnews.com/fox23.com/content/tncms/assets/v3/editorial/f/7a/f7af75f5-8f31-569b-b0de-9743db33ca33/63e416c7a6418.image.jpg?resize=889%2C500",
      wiki: "https://en.wikipedia.org/wiki/Mark_Zuckerberg",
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
                Chat
              </h1>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
                Join discussions, ask questions, and collaborate with developers in real-time.
              </p>
            </section>

            {/* Chat List Section */}
            <section className="space-y-6">
              {chats.map((chat, idx) => (
                <a
                  key={idx}
                  href={chat.wiki}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="flex items-start gap-4 bg-blue-50 dark:bg-blue-900/10 p-6 rounded-xl shadow-sm border dark:border-slate-800 transition-all transform group-hover:scale-[1.02] group-hover:shadow-md duration-300 ease-in-out">
                    {/* Avatar */}
                    <img
                      src={chat.avatar}
                      alt={chat.user}
                      className="w-16 h-16 object-cover rounded-full border-2 border-white dark:border-slate-700 shadow-sm"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 dark:text-blue-400">
                        {chat.user}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 mt-1">
                        {chat.message}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </section>

            {/* Closing CTA Section */}
            <section className="bg-blue-600 dark:bg-blue-700 p-10 rounded-xl text-white shadow-lg text-center">
              <h2 className="text-3xl font-bold mb-4">Join the Conversation</h2>
              <p className="text-lg max-w-2xl mx-auto opacity-90">
                Engage with developers, share knowledge, and get answers quickly in our community chat.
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

export default ChatPage;