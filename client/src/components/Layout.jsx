import React from "react";
import Header from "./Header";
import LeftSidebar from "./LeftSidebar";

const Layout = ({ children }) => {
  return (
    // Outer shell handles Dark Mode background
    <div className="bg-white dark:bg-slate-950 transition-colors duration-300 min-h-screen flex flex-col">
      <Header />
      
      {/* This flex container mimics your original:
         <div className="flex w-full"> 
      */}
      <div className="flex w-full relative">
        <LeftSidebar />
        
        {/* We render children directly here. 
           This allows the Page to inject both <main> AND <RightSidebar> side-by-side.
        */}
        {children}
      </div>
    </div>
  );
};

export default Layout;