import React from "react";
import { Outlet, Link } from "react-router-dom";

// Simple layout component for post-related routes
// It renders a small header/nav and an Outlet for nested routes
const Postlayout = () => {
  return (
    <main className="post-layout">
      <header style={{ marginBottom: "1rem" }}>
        <h2>Posts</h2>
        <nav>
          <Link to="/postpage" style={{ marginRight: "0.5rem" }}>All Posts</Link>
          <Link to="/newpost">New Post</Link>
        </nav>
      </header>

      {/* nested route content (Postpage or Post) will render here */}
      <Outlet />
    </main>
  );
};

export default Postlayout;
