
// import React, { useState, useEffect } from "react";
// import { Routes, Route, useNavigate } from "react-router-dom";
// import { format } from "date-fns";
// import Nav from "./Compo/Nav";
// import Home from "./Compo/Home";
// import About from "./Compo/About";
// import Newpost from "./Compo/Newpost";
// import Edit from "./Compo/Edit";
// import Postpage from "./Compo/Postpage";
// import Missing from "./Compo/Missing";
// import api from "./api/news";
// import useAxiosFetch from "./hooks/useAxiosFetch";

// const Copy = () => {
//   const navigate = useNavigate();
//   const { data, fetchError, isLoading } = useAxiosFetch(
//     "http://localhost:3001/news"
//   );

//   const [posts, setPosts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [postTitle, setPostTitle] = useState("");
//   const [postbody, setPostBody] = useState("");
//   const [editTitle, setEditTitle] = useState("");
//   const [editBody, setEditBody] = useState("");

//   // Update posts after fetching
//   useEffect(() => {
//     if (Array.isArray(data)) setPosts(data);
//     else setPosts([]);
//   }, [data]);

//   // Filter posts for search
//   useEffect(() => {
//     if (!Array.isArray(posts)) return;
//     const filtered = posts.filter((post) => {
//       const title = post.title?.toLowerCase() || "";
//       const body = post.body?.toLowerCase() || "";
//       return (
//         title.includes(search.toLowerCase()) ||
//         body.includes(search.toLowerCase())
//       );
//     });
//     setSearchResults([...filtered].reverse());
//   }, [posts, search]);

//   // Handle new post
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!postTitle || !postbody) return;
//     const id = Date.now();
//     const datetime = format(new Date(), "MMMM dd, yyyy");
//     const newpost = { id, title: postTitle, datetime, body: postbody };

//     try {
//       const response = await api.post("/news", newpost);
//       setPosts([...posts, response.data]);
//       setPostTitle("");
//       setPostBody("");
//       navigate("/");
//     } catch (err) {
//       console.error(err.message);
//     }
//   };

//   // Handle edit
//   const handleEdit = async (
//     postId,
//     editTitle,
//     editBody,
//     posts,
//     setPosts,
//     setEditTitle,
//     setEditBody,
//     setEditId
//   ) => {
//     const datetime = format(new Date(), "MMMM dd, yyyy");
//     const updatedPost = {
//       id: Number(postId),
//       title: editTitle,
//       body: editBody,
//       datetime,
//     };

//     try {
//       const response = await api.put(`/news/${postId}`, updatedPost);
//       setPosts(
//         posts.map((post) => (post.id === Number(postId) ? response.data : post))
//       );
//       setEditTitle("");
//       setEditBody("");
//       setEditId(null);
//     } catch (err) {
//       console.log("PUT error:", err.message);
//     }
//   };

//   // Handle delete
//   const handleDelete = async (id) => {
//     try {
//       await api.delete(`/news/${id}`);
//       setPosts(posts.filter((post) => post.id !== id));
//       navigate("/");
//     } catch (err) {
//       console.log(err.message);
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col">
//       {/* Fixed Navbar */}
//       <Nav search={search} setSearch={setSearch} />

//       {/* Scrollable content below navbar */}
//       <div className="flex-1 mt-[65px] overflow-y-auto bg-ivory p-4">
//         {fetchError && <p className="text-red-500">{fetchError}</p>}
//         {isLoading && <p>Loading...</p>}

//         <Routes>
//           <Route path="/" element={<Home posts={searchResults} />} />
//           <Route
//             path="/post"
//             element={
//               <Newpost
//                 handleSubmit={handleSubmit}
//                 postTitle={postTitle}
//                 setPostTitle={setPostTitle}
//                 postbody={postbody}
//                 setPostBody={setPostBody}
//               />
//             }
//           />
//           <Route
//             path="/Edit/:id"
//             element={
//               <Edit
//                 posts={posts}
//                 handleEdit={handleEdit}
//                 editTitle={editTitle}
//                 setEditTitle={setEditTitle}
//                 editBody={editBody}
//                 setEditBody={setEditBody}
//               />
//             }
//           />
//           <Route
//             path="/post/:id"
//             element={<Postpage posts={posts} handledeltlete={handleDelete} />}
//           />
//           <Route path="/About" element={<About />} />
//           <Route path="*" element={<Missing />} />
//         </Routes>
//       </div>
//     </div>
//   );
// };

// export default Copy;
import React from 'react'
import { Route, Router, Routes } from 'react-router-dom'

function Copy() {
  return (
    <div>
      
    </div>
  )
}

export default Copy
