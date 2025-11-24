// import React from "react";
// import { menuItemsData } from "../assets/assets";
// import { NavLink } from "react-router-dom";

// function MenuItems({ setSidebarOpen, sidebarOpen }) {
//   const items = Array.isArray(menuItemsData) ? menuItemsData : [];

//   if (!items.length) {
//     console.warn("menuItemsData is empty or missing. Sidebar will render no items.");
//   }

//   return (
//     <div className="px-4 text-gray-600 space-y-1 font-medium">
//       {items.map(({ to, label, Icon }) => (
//         <NavLink
//           key={to}
//           to={to}
//           end={to === "/"}
//           onClick={() => setSidebarOpen && setSidebarOpen(false)}
//           className={({ isActive }) => {
//             const base = "px-3.5 py-2 flex items-center rounded-xl transition-all duration-150";
//             const state = isActive ? "bg-indigo-50 text-indigo-700" : "hover:bg-gray-50";
//             const justify = sidebarOpen ? "justify-end" : "justify-center";
//             const marginRight = "mr-4";
//             return `${base} ${justify} ${state} ${marginRight}`;
//           }}
//         >
//           {Icon ? (
//             <Icon className={`w-12 h-12 ${sidebarOpen ? "mr-3" : ""}`} />
//           ) : (
//             <span className={`w-5 h-5 inline-block bg-gray-300 rounded ${sidebarOpen ? "mr-3" : ""}`} />
//           )}

//           <span
//             className={`text-sm truncate transition-opacity duration-150 ${
//               sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
//             }`}
//           >
//             {label}
//           </span>
//         </NavLink>
//       ))}
//     </div>
//   );
// }

// export default MenuItems;
// import React from "react";
// import { menuItemsData } from "../assets/assets";
// import { NavLink } from "react-router-dom";

// function MenuItems({ setSidebarOpen, sidebarOpen }) {
//   const items = Array.isArray(menuItemsData) ? menuItemsData : [];

//   if (!items.length) {
//     console.warn("menuItemsData is empty or missing. Sidebar will render no items.");
//   }

//   // If sidebar is collapsed (icons-only), render a centered vertical icon column with large gaps
//   if (!sidebarOpen) {
//     return (
//       <nav className="flex flex-col items-center py-6 space-y-10">
//         {items.map(({ to, label, Icon }) => (
//           <NavLink
//             key={to}
//             to={to}
//             end={to === "/"}
//             onClick={() => setSidebarOpen && setSidebarOpen(false)}
//             className={({ isActive }) =>
//               `w-10 h-10 flex items-center justify-center rounded-md transition-colors duration-150 ${
//                 isActive ? "bg-gray-700 text-white" : "hover:bg-gray-200 text-gray-600"
//               }`
//             }
//             title={label}
//           >
//             {Icon ? (
//               <Icon className="w-6 h-6" />
//             ) : (
//               <span className="w-6 h-6 bg-gray-400 rounded" />
//             )}
//           </NavLink>
//         ))}
//       </nav>
//     );
//   }

//   // Expanded sidebar: icon + label
//   return (
//     <div className="px-3 text-gray-300 space-y-1 font-medium">
//       {items.map(({ to, label, Icon }) => (
//         <NavLink
//           key={to}
//           to={to}
//           end={to === "/"}
//           onClick={() => setSidebarOpen && setSidebarOpen(false)}
//           className={({ isActive }) => {
//             const base = "px-3 py-2 flex items-center gap-3 rounded-md transition-colors duration-150";
//             const state = isActive ? "bg-gray-700/50 text-white" : "hover:bg-gray-700/30 text-gray-300";
//             return `${base} ${state}`;
//           }}
//         >
//           {Icon ? (
//             <Icon size={18} className="shrink-0" />
//           ) : (
//             <span className="w-5 h-5 inline-block bg-gray-500 rounded" />
//           )}
//           <span className="text-sm font-medium">{label}</span>
//         </NavLink>
//       ))}
//     </div>
//   );
// }

// export default MenuItems;
import React from "react";
import { menuItemsData } from "../assets/assets";
import { NavLink } from "react-router-dom";

const MenuItems = ({ setSidebarOpen,  }) => {
  const items = Array.isArray(menuItemsData) ? menuItemsData : [];

  return (
    <div className="px-6 text-gray-600 space-y-1 font-medium">
      {items.map(({ to, label, Icon }) => (
        // Resolve top-level absolute paths to be inside the authenticated `/layout` shell.
        // This keeps `menuItemsData` unchanged while ensuring NavLink targets render inside Layout's Outlet.
        <NavLink
          key={to}
          to={(to || "/").startsWith("/") ? `/layout${to === "/" ? "" : to}` : to}
          end={to === "/"}
          onClick={() => setSidebarOpen && setSidebarOpen(false)}
          className={({ isActive }) =>
            `px-3.5 py-2 flex items-center gap-6 rounded-xl transition-colors duration-150 ${
              isActive
                ? "bg-indigo-50 text-indigo-700"
                : "hover:bg-gray-50 text-gray-600"
            }`
          }
        >
          {Icon ? (
            // put sizing on the icon, don't try to use `gap-*` on the svg itself
            <Icon className="w-5 h-5 shrink-0" />
          ) : (
            <span className="w-5 h-5 inline-block bg-gray-300 rounded shrink-0" />
          )}
          <span className="text-sm">{label}</span>
        </NavLink>
      ))}
    </div>
  );
};

export default MenuItems;
