// import React from "react";
// const Newpost = ({
//   handleSubmit,
//   postTitle,
//   setPostTitle,
//   postbody,
//   setPostBody,
// }) => {
//   return (
//     <main className="Newpost">
//       <h2 className="mt-200">Newpost</h2>
//       <form className="Newpostform" onSubmit={handleSubmit}>
//         <label htmlFor="postTitle">Title</label>
//         <input  className="w-4 h-4"
//           id="postTitle"
//           type="text"
//           required
//           value={postTitle}
//           onChange={(e) => setPostTitle(e.target.value)}
//         />

//         <textarea
//           id="Postbody"
//           type="type"
//           required
//           value={postbody}
//           onChange={(e) => setPostBody(e.target.value)}
//         />
//         <button type="submit">Submit</button>
//       </form>
//     </main>
//   );
// };
// export default Newpost;
import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";

function Newpost() {
  const [titlePost, setTitlePost] = useState("");
  const [postBody, setPostBody] = useState("");

  const handleSubmit = {};
  return (
    <>
      <Typography
        variant="h5"
        padding={1}
        sx={{
          fontWeight: "bold",
          ml: 3,
          color: "#0838fb",
          textShadow: "1px 1px 1px #ccc",
          fontFamily: "-moz-initial",
        }}
      >
        New Post
      </Typography>
      <Container>
        <TextField
          fullWidth
          label="Post Title"
          size="small"
          variant="outlined"
          value={titlePost}
          onChange={(e) => setTitlePost(e.target.value)}
        />

        <TextField
          fullWidth
          label="Post Body"
          size="small"
          variant="outlined"
          multiline
          className="mt-5 p-8"
          value={postBody}
          onChange={(e) => setPostBody(e.target.value)}
        />

        <Button
          variant="contained"
          color="primary"
          type="submit"
          onClick={handleSubmit}
        >
          Submit
        </Button>
      </Container>
    </>
  );
}

export default Newpost;
