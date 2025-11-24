import React from "react";
import { assets } from "../assets/assets";
import { Star } from "lucide-react";
import {SignIn} from "@clerk/clerk-react";

function Login() {
  return (
  <div className="min-h-screen flex flex-col md:flex-row md:items-center">
      <img
        src={assets.bgImage}
        alt="Placeholder"
        className="absolute top-0 left-0 -z-1 w-full h-full object-cover"
      />
      <div className="flex-1 flex flex-col items-start justify-center px-6 md:px-10 lg:pl-40 lg:pr-10">
        <img src={assets.logo} alt="" className="h-12 object-contain mb-6" />
        <div className="max-w-lg">
          <div className="flex items-center justify-center gap-3 mb-4 max-md:mt-10">
            <img src={assets.group_users} alt="Profile" className="h-8 md:h-10 rounded-full object-cover" />
            <div>
              <div className="flex items-center justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    fill="currentColor"
                    stroke="none"
                    className="w-3 h-3 md:w-5 md:h-5 text-[#d4af37]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-sm text-gray-700">Used by 12k+ developers</p>
            </div>
          </div>
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight bg-gradient-to-r from-indigo-900 to-purple-400 bg-clip-text "
            style={{ WebkitBackgroundClip: 'text', }}
          >
            More than Edart
            <br />
            truly connect
          </h1>

          <p className="mt-4 text-lg md:text-xl text-indigo-900">
            Connect with global community on Edart.
          </p>
        </div>
        <span className="md:h-10"></span>
      </div>
      <div className="flex-1 flex items-center justify-center p-6 mb-10 sm:p-10 md:pr-10 lg:pr-20">
        {/* make inner wrapper full-height so SignIn can truly center vertically */}
        <div className="w-full max-w-sm h-full flex items-end justify-center">
          <SignIn />
        </div>
      </div>
    </div>
  );
}

export default Login;
