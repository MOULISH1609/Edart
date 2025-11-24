import React from "react";
import {
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import Layout from "./Compo/Layout";
import Home from "./Compo/Home";
import Post from "./Compo/Post";
import Nav from "./Compo/Nav";
import Login from "./Compo/Login";
import Feed from "./Compo/Feed";

import { useUser } from "@clerk/clerk-react";
import Messages from "./Compo/Messages";
import ChatBox from "./Compo/ChatBox";
import Connections from "./Compo/Connections";
import Discover from "./Compo/Discover";
import Profile from "./Compo/Profile";
import CreatePost from "./Compo/CreatePost";
function App() {
  // use Clerk's isSignedIn flag to avoid waiting for full user object
  const { isSignedIn } = useUser();
  // debug
  console.log('isSignedIn ->', isSignedIn);
  return (
    <div>
      <Routes>
        {/* Layout is the authenticated shell; nest app routes so Outlet renders content */}
        <Route path="/layout" element={<Layout />}>
          <Route index element={<Feed />} />
          <Route path="messages" element={<Messages />} />
          <Route path="messages/:userId" element={<ChatBox />} />
          <Route path="connections" element={<Connections/>} />
          <Route path="discover" element={<Discover/>} />
          <Route path="profile" element={<Profile/>} />
          <Route path="profile/:profileId" element={<Profile/>} />
          <Route path="create-post" element={<CreatePost/>} />
        </Route>

        {/* Public / auth routes */}
        <Route path="/login" element={<Login />} />

        {/* If signed in, redirect root to /layout; otherwise show Login */}
        <Route path="/" element={!isSignedIn ? <Login /> : <Navigate to="/layout"  />} />
      </Routes>
    </div>
  );
}

export default App;
