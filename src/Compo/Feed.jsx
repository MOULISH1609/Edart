// import React from "react";
// import Post from "./Post";
// const Feed=({posts})=>{
//     return(
//         <div className="Feed">
//             {posts.map((post)=>(
//             <Post key={post.id} post={post}/>
//             ))}
//         </div>
//     )
// }
// export default Feed;

import React, { useEffect, useState } from "react";
// import { dummyPostsData,  } from "../assets/assets";
import Loading from "./Loading";
import StoriesBar from "./StoriesBar";

const Feed = () => {
  // const [feeds, setFeeds] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFeeds = async () => {
    // simulate fetching data (synchronous here because we use dummy data)
    // setFeeds(dummyPostsData);
    setLoading(false);
  };

  useEffect(() => {
    fetchFeeds();
  }, []);

  // Show loading indicator until feeds are loaded
  if (loading) return <Loading />;

  return (
    <div className="h-full overflow-y-auto no-scrollbar py-10 xl:pr-5 flex flex-col items-start gap-8">
     <div>
    <StoriesBar />
      <div className="p-4 space-y-6">List of Post</div>
     </div>
     <div>
      <div>
        <h1>Sponsored</h1>
     </div>
      <div>Ad content</div>
    </div>
    </div>
  );
};

export default Feed;
