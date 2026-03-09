import React from "react";
import Layout from "../components/Layout";
import RightSidebar from "../components/RightSidebar";

const UsersPage = () => {
  const users = [
    {
      name: "Sharon T Kuriyakose",
      role: "Frontend Developer",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      name: "Sarathy M",
      role: "Backend Developer",
      avatar: "https://i.pravatar.cc/150?img=2",
    },
    {
      name: "Saran Senthur S",
      role: "Fullstack Developer",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
    {
      name: "Vishnukumar s",
      role: "Data Scientist",
      avatar: "https://i.pravatar.cc/150?img=4",
    },
    {
      name: "Sathyanarayanan B",
      role: "Game Developer",
      avatar: "https://d2908q01vomqb2.cloudfront.net/91032ad7bbcb6cf72875e8e8207dcfba80173f7c/2019/06/06/iStock-846845620-1024x421.jpg",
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
                Users
              </h1>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
                Explore top developers and contributors. Connect with their profiles, learn from their expertise, and grow your network.
              </p>
            </section>

            {/* Users List Section */}
            <section className="space-y-6">
              {users.map((user, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-6 bg-green-50 dark:bg-green-900/10 p-6 rounded-xl shadow-sm border dark:border-slate-800 transition-all transform hover:scale-[1.02] hover:shadow-md duration-300 ease-in-out"
                >
                  {/* Avatar Section */}
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-20 h-20 object-cover rounded-full border-2 border-white dark:border-slate-700 shadow-sm"
                  />
                  <div>
                    {/* Name + Role */}
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-green-400">
                      {user.name}
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 mt-1">
                      {user.role}
                    </p>
                  </div>
                </div>
              ))}
            </section>

            {/* Closing CTA Section */}
            <section className="bg-green-600 dark:bg-green-700 p-10 rounded-xl text-white shadow-lg text-center">
              <h2 className="text-3xl font-bold mb-4">Discover Users</h2>
              <p className="text-lg max-w-2xl mx-auto opacity-90">
                Stay connected with developers leading the way in technology, sharing insights, and contributing to projects worldwide.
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

export default UsersPage;