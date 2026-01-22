import React, { useState } from "react";
import Sidebar from "../componants/Sidebar";
import RightSidebar from "../componants/RightSidebar";
import ChatContainer from "../componants/ChatContainer";
import { useContext } from "react";
import { ChatContext } from "../../context/chatContext.jsx";


const HomePage = () => {
  const { selectedUser } = useContext(ChatContext);

  return (
    <div className="border w-full h-screen sm:px-[15%] sm:py-[5%]">
      <div
        className={`grid backdrop-blur-xl border-2 border-gray-600 rounded-2xl overflow-hidden h-full
        grid-cols-1 relative ${
          selectedUser
            ? "md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr]"
            : "md:grid-cols-2"
        }`}
      >
        <Sidebar />
        <ChatContainer />
        <RightSidebar />
      </div>
    </div>
  );
};

export default HomePage;
