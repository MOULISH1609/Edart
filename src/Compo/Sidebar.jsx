// import {
//   MessageSquare,
//   Search,
//   Folder,
//   Layers,
//   User,
// } from "lucide-react";

// export default function Sidebar() {
//   return (
//     <aside className="w-64 bg-[#1e1f22] h-screen fixed left-0 top-0 flex flex-col justify-between border-r border-gray-800">
//       {/* Top Section */}
//       <div className="flex flex-col p-3">
//         <h2 className="text-lg font-semibold mb-3 text-gray-300 px-2">ChatGPT</h2>

//         <nav className="flex flex-col space-y-1">
//           <SidebarItem icon={<MessageSquare size={18} />} label="New chat" />
//           <SidebarItem icon={<Search size={18} />} label="Search chats" />
//           <SidebarItem icon={<Folder size={18} />} label="Library" />
//           <SidebarItem icon={<Layers size={18} />} label="Projects" />
//         </nav>
//       </div>

//       {/* Bottom Section */}
//       <div className="flex flex-col space-y-1 p-3 border-t border-gray-800">
//         <SidebarItem icon={<User size={18} />} label="Moulish" />
//         <SidebarItem icon={<span className="text-yellow-400">★</span>} label="Upgrade" />
//       </div>
//     </aside>
//   );
// }

// function SidebarItem({ icon, label }) {
//   return (
//     <button className="flex items-center gap-3 text-sm text-gray-300 hover:bg-gray-700/40 rounded-md px-3 py-2 transition-colors w-full">
//       {icon}
//       <span>{label}</span>
//     </button>
//   );
// }
import React from "react";
import { assets, dummyUserData } from "../assets/assets";
import { useNavigate, Link } from "react-router-dom";
import MenuItems from "./MenuItems";
import { CirclePlus, LogOut } from "lucide-react";
import { UserButton, useClerk } from "@clerk/clerk-react";

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();
  const user = dummyUserData;
  const { signOut } = useClerk();

  return (
    <div
      className={`w-60 xl:w-72 bg-white border-r border-gray-200 flex flex-col justify-between items-center max-sm:absolute top-6 bottom-6 z-20  ${
        sidebarOpen ? "translate-x-0" : "max-sm:-translate-x-full"
      }transition-all  duration-300 ease-in-out`}
    >
      <div className="w-full">
        <img
          onClick={() => navigate("/")}
          src={assets.logo}
          className="w-26 ml-7 my-2 cursor-pointer"
          alt=""
        />
        <hr className="border-gray-300 mb-7" />
        <MenuItems sidebarOpen={true} setSidebarOpen={setSidebarOpen} />

        <Link
          to="/layout/create-post"
          className="flex items-center justify-center gap-2 py-2.5  mt-6 mb-6 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-700 hover:to-purple-800 active:scale-95  transition text-white cursor-pointer"
          aria-label="Create Post"
        >
          <CirclePlus className="w-5 h-5" />
          <span className="font-medium">Create Post</span>
        </Link>
      </div>
      <div className="w-full border-t border-gray-200 p-4 px-7 flex items-center justify-between gap-10">
        <div className="flex gap-2 items-center cursor-pointer">
          <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
            <UserButton />
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-700 truncate">{user.full_name}</h4>
            <p className="text-xs text-gray-500">@{user.username}</p>
          </div>
        </div>
        <LogOut onClick={signOut} className="w-4.5 text-gray-400 hover:text-gray-700 transition cursor-pointer" />
      </div>
    </div>
  );
}

export default Sidebar;
