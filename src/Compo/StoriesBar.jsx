// import React, { useEffect, useState } from "react";
// import { dummyStoriesData } from "../assets/assets";
// import { Plus } from "lucide-react";

// const StoriesBar = () => {
//   const [stories, setStories] = useState([]);

//   const fetchStories = () => {
//     setStories(dummyStoriesData);
//   };

//   useEffect(() => {
//     fetchStories();
//   }, []);

//   return (
//     <div className="w-full sm:w-[calc(100vw-240px)] lg:max-w-2xl no-scrollbar overflow-x-auto px-4 sm:ml-60 xl:ml-72">
//       <div className="flex gap-4 pb-5">
//         <div className="rounded-lg shadow-sm min-w-30 max-w-30 max-h-40 aspect-[3/4] cursor-pointer hover:shadow-lg transition-all duration-200 border-2 border-dashed border-indigo-300 bg-gradient-to-b from-indigo-50 to-white">
//           <div className="h-full flex flex-col items-center justify-center p-4">
//             <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center mb-3">
//               <Plus className="w-5 h-5 text-white" />
//             </div>
//             <p className="text-sm font-medium text-slate-700 text-center">
//               Create Story
//             </p>
//           </div>
//         </div>
//         {stories.map((story, index) => (
//           <div
//             key={index}
//             className={`relative rounded-lg shadow min-w-30 max-h-40 cursor-pointer hover:shadow-lg transition-all duration-200 bg-gradient-to-b from-indigo-500 to-purple-600 hover:from-indigo-700 hover:to-purple-800 active:scale-95`}
//           >
//             <img
//               src={story.user.profile_picture}
//               alt=""
//               className="absolute size-4 top-3 left-3 z-10 rounded-full ring ring-gray-100 shadow"
//             />
//             <p className="absolute top-18 left-3 text-white/60 text-sm truncate max-w-24">
//               {story.content}
//             </p>
//             <p className="text-white absolute bottom-1 right-2 z-10 text-xs">
//               {story.createdAt}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default StoriesBar;
import React, { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { dummyStoriesData } from "../assets/assets";
import Stack from "@mui/material/Stack";
import Avatar from "@mui/material/Avatar";
import moment from "moment";
import StoryModal from "./StoryModal";

const StoriesBar = () => {
  const [stories, setStories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  // const [viewedStory, setViewedStory] = useState(null);

  const fetchStories = () => {
    setStories(dummyStoriesData);
  };
  useEffect(() => {
    fetchStories();
  }, []);

  return (
    <div className="w-full sm:w-[calc(100vw-240px)] lg:max-w-2xl overflow-x-auto px-6 sm:ml-60 xl:ml-72">
      <div  className="flex gap-8 pb-4 items-start snap-x snap-mandatory scrollbar-thin scrollbar-thumb-gray-400 px-2">
        {/* Create Story Card */}
        <div  onClick={()=>setShowModal(true)}  className="snap-start flex-shrink-0 min-w-[120px] h-[200px] rounded-lg border-2 border-dashed border-indigo-300 bg-gradient-to-b from-indigo-50 to-white flex flex-col items-center justify-center p-4 shadow-sm cursor-pointer">
          <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center mb-3 shadow">
            <Plus className="w-6 h-6 text-white" />
          </div>
          <p className="text-sm font-medium text-gray-700 text-center">
            Create Story
          </p>
        </div>

        {/* Story Cards */}
        {stories.map((story, index) => {
          const bgUrl = story.media_url || null;
          const cardStyle = bgUrl
            ? {
                backgroundImage: `url(${bgUrl})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                spacing: 20,
              }
            : {
                backgroundImage: `linear-gradient(180deg, ${
                  story.background_color || "#6366f1"
                }, #a78bfa)`,
              };

          return (
            <div
              key={index}
              className="snap-start flex-shrink-0 min-w-[160px] h-[200px] rounded-lg shadow-lg relative overflow-hidden transform hover:scale-[.99] transition-all duration-200 cursor-pointer"
              style={cardStyle}
            >
              {/* Profile picture (top-left) - full image visible inside circular frame */}
              {/* <div className="absolute top-3 left-3 z-40">
                <div className="w-2 h-2 rounded-full bg-white p-0.5 shadow-md">
                
                  <Stack direction="row" spacing={1}>
                    <Avatar
                       alt={story.user?.full_name || "profile"}
                      src={story.user?.profile_picture}
                      sx={{ width: 56, height: 56,  }}
                    />
                  </Stack>
                </div>
               
             
                  <div className="flex-1 min-w-0 left-16 bottom-16 right-16 z-40 flex items-end ">
                    <p className="text-sm font-semibold items-end text-white truncate">{story.content}</p>
                  </div>
                  <div className="flex-shrink-0">
                    <p className="text-xs text-white/90 bg-black/25 px-2 py-0.5 rounded">{moment(story.createdAt).fromNow()}</p>
                    {
                      story.media_type === "image" ?
                      <img src={story.media_url} alt="" className="w-full h-full object-cover hover:scale-110 transition duration-500 opacity-70 hover:opacity-80" />
                      :
                      <video src={story.media_url} al className=" absolute inset-0w-full h-full object-cover hover:scale-110 transition duration-500 opacity-70 hover:opacity-80"  />
                    }
                  </div>
                </div> */}
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                {/* Background video or image */}
                {story.media_type !== "text" && (
                  <div className="absolute inset-0  z-1 w-full h-full rounded-xl overflow-hidden">
                    {story.media_type === "image" ? (
                      <img
                        src={story.media_url}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover hover:scale-110 transition duration-500 opacity-70 hover:opacity-80"
                      />
                    ) : (
                      <video
                        src={story.media_url}
                        autoPlay
                        loop
                        muted
                        className="absolute inset-0 w-full h-full object-cover hover:scale-110 transition duration-500 opacity-70 hover:opacity-80"
                      />
                    )}
                  </div>
                )}

                {/* Overlay elements */}
                <div className="absolute inset-0 z-40 flex flex-col justify-between p-3">
                  {/* Top-left profile */}
                  <div className="flex items-center space-x-2">
                    <Avatar
                      alt={story.user?.full_name || "profile"}
                      src={story.user?.profile_picture}
                      sx={{ width: 48, height: 48 }}
                    />
                    {/* <p className="text-sm font-medium text-white">
                      {story.user?.full_name}
                    </p> */}
                  </div>

                  <p
                    className="text-sm font-semibold text-white break-words max-w-[70%]"
                    style={{
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {story.content}
                  </p>
                  <p className="text-xs items-end justify-end text-white/90 bg-black/25 px-2 py-0.5 rounded flex-shrink-0">
                    {moment(story.createdAt).fromNow()}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {showModal && (
        <StoryModal setShowModal={setShowModal} fetchStories={fetchStories} />
      )}
    </div>
  );
};

export default StoriesBar;
