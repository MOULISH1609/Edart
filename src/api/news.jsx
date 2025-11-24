// import axios from "axios";
// export default axios.create({
//     baseURL: "http://localhost:3001"
// });

// import axios from "axios";

// const news = () =>
//   axios.create({
//     baseURL: "http://localhost:3001",
//     headers: { "Content-Type": "application/json" },
//   });

// export default news;


// news.js
import axios from "axios";

// Create an Axios instance
const api = axios.create({
  baseURL: "http://localhost:3001", // your backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
