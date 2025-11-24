// import React from "react";
// import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
// import { FaRegComment } from "react-icons/fa";
// import { PiPaperPlaneTilt } from "react-icons/pi";
// import { BsThreeDots } from "react-icons/bs";
// import mcflogo from "../Images/Profile.png";
// import { Link } from "react-router-dom";

// const Post = ({ post, liked, handleLike }) => {
//   return (
//     <div className="flex justify-center bg-gray-100 py-8">
//       <div className="relative w-full max-w-md card-container">
//         <div className="card-wrapper bg-white rounded-2xl p-4 z-10">
//           {/* Header */}
//           <div className="flex items-center justify-between px-4 py-3">
//             <div className="flex items-center gap-3">
//               <img
//                 src={mcflogo}
//                 alt="Profile"
//                 className=" image-wrappper w-[70px] h-[70px] rounded-full object-cover border gap-6"
//               />
//               <div>
//                 <h3 className="text-sm font-semibold text-gray-900">
//                   {post.username || "username_here"}
//                 </h3>
//                 <p className="text-xs text-gray-500">
//                   {post.datetime || "Oct 15, 2025"}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Post Image */}
//           <div className="bg-gray-50 flex justify-center items-center">
//             <img
//               src={post.image || mcflogo}
//               alt="Post"
//               className="w-96 h-96 object-cover rounded-md"
//             />
//           </div>

//           {/* Action Buttons */}
//           <div className="flex items-center justify-between px-4 py-3">
//             <div className="flex items-center space-x-5 custom-gap">
//               <button
//                 onClick={handleLike}
//                 className="hover:scale-110 transition-transform"
//               >
//                 {liked ? (
//                   <AiFillHeart size={28} className="text-red-500" />
//                 ) : (
//                   <AiOutlineHeart size={28} className="text-gray-800" />
//                 )}
//               </button>
//               <button className="hover:scale-110 transition-transform">
//                 <FaRegComment size={26} className="text-gray-800" />
//               </button>
//               <button className="hover:scale-110 transition-transform">
//                 <PiPaperPlaneTilt size={26} className="text-gray-800" />
//               </button>
//             </div>
//           </div>

//           {/* Likes Count */}
//           <div className="px-4 mb-11 like-commend">
//             <p className="font-semibold text-sm text-gray-900 mb-11 ml-4">
//               {post.likes || "128"} likes
//             </p>
//           </div>

//           {/* Caption */}
//           <div className="px-4 py-1 ml-11 post-title">
//             <Link to={`post/${post.id}`}>
//               <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-indigo-600 transition-colors ml-24">
//                 {post.title || "Post Title"}
//               </h2>
//             </Link>
//             <div className="p-4 bg-white rounded-lg shadow-md post-title">
//               <p className="text-gray-700 text-lg leading-relaxed">
//                 {post.body?.length <= 200
//                   ? post.body
//                   : post.body?.slice(0, 200) + "..."}
//               </p>
//             </div>
//           </div>

//           {/* View Comments */}
//           <div className="px-4 pb-3 post-title">
//             <Link
//               to={`post/${post.id}`}
//               className="text-sm text-gray-500 hover:text-gray-700"
//             >
//               View all {post.comments || 12} comments
//             </Link>
//           </div>

//           {/* Add Comment Input */}
//           <div className="border-t border-gray-200 px-4 py-3 flex items-center gap-3 size-9 ">
//             <input
//               type="text"
//               placeholder="Add a comments..."
//               className="flex-1 text-sm bg-transparent outline-none"
//             />
//             <button className="text-blue-500 font-semibold text-sm hover:text-blue-600 ">
//               Post
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Post;
import Typography from "@mui/material/Typography";
import React, { useEffect, useState } from "react";
import mcflogo from "../Images/Profile.png";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
// import { IoIosShareAlt } from "react-icons/io";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import InsertCommentOutlinedIcon from "@mui/icons-material/InsertCommentOutlined";
import Nav from "./Nav";

function Post() {
  const [currentDateTime, setCurrentDateTime] = useState("");

  // Live date + time (updates every second)
  useEffect(() => {
    const formatDateTime = () => {
      const now = new Date();
      const day = String(now.getDate()).padStart(2, "0");
      const month = String(now.getMonth() + 1).padStart(2, "0"); // months are zero-based
      const year = now.getFullYear();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    };

    setCurrentDateTime(formatDateTime());
    const timer = setInterval(() => setCurrentDateTime(formatDateTime()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Right fixed column (full height) */}
      {/* <aside className="w-64 bg-white h-screen fixed right-0 top-0 border-l border-gray-200 p-4">
        <Nav />
      </aside> */}

      {/* Main content area, offset by left and right sidebars */}
      <div className="ml-64 mr-64 min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <div className="w-full max-w-3xl">
        {/* Header / Title centered */}
        <div className="w-16 h-full">
          <h1>Helloo</h1>
        </div>
        <div className="text-center mb-6">
          <Typography
            variant="h5"
            padding={1}
            sx={{
              fontWeight: "bold",
              color: "#0838fb",
              textShadow: "1px 1px 1px #ccc",
              fontFamily: "-moz-initial",
            }}
          >
            New Post
          </Typography>

          <h4 className="text-sm text-gray-700">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Et, dolorem
            🚀.
          </h4>
          <div className="flex justify-center mt-4">
            <Stack direction="row" spacing={2} padding={2} alignItems="center">
              <Avatar src="/broken-image.jpg" />
              <h3 className="text-sm font-semibold text-gray-900">User Name</h3>
            </Stack>
          </div>
        </div>

        {/* Centered card */}
        <div className="mx-auto max-w-md">
          <div className="bg-white rounded-2xl p-6 shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={mcflogo}
                  alt="Profile"
                  className="w-[70px] h-[70px] rounded-full object-cover border"
                />
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">
                    User Name
                  </h3>
                  <p className="text-xs text-gray-500">{currentDateTime}</p>
                </div>
              </div>

              <div className="flex items-center gap-12 text-gray-600">
                <FavoriteBorderIcon
                  fontSize="medium"
                  className="cursor-pointer hover:text-red-500"
                />
                <InsertCommentOutlinedIcon
                  fontSize="medium"
                  className="cursor-pointer hover:text-gray-800"
                />
                <SendOutlinedIcon
                  fontSize="medium"
                  className="cursor-pointer hover:text-gray-800"
                />
              </div>
            </div>

            <div className="mt-4">
              <Typography variant="h6" gutterBottom>
                Post Title
              </Typography>
              <p className="text-gray-700">
                This is a clean, centered post area. Replace this text with your
                post content.
              </p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </>
  );
}

export default Post;
