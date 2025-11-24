// import { useState, useEffect } from "react";
// import axios from "axios";

// const useAxiosFetch = (dataUrl) => {
//   const [data, setData] = useState([]);
//   const [fetchError, setFetchError] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);

//   useEffect(() => {
//     let isMounted = true;
//     const source = axios.CancelToken.source();

//     const fetchData = async () => {
//       setIsLoading(true);
//       try {
//         const response = await axios.get(dataUrl, { cancelToken: source.token });
//         if (isMounted) setData(response.data);
//       } catch (err) {
//         if (isMounted) setFetchError(err.message);
//       } finally {
//         isMounted && setIsLoading(false);
//       }
//     };

//     fetchData();

//     return () => {
//       isMounted = false;
//       source.cancel();
//     };
//   }, [dataUrl]);

//   return { data, fetchError, isLoading };
// };

// export default useAxiosFetch;
import { useState, useEffect } from "react";
import axios from "axios";

const useAxiosFetch = (dataUrl) => {
  const [data, setData] = useState([]);
  const [fetchError, setFetchError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const source = axios.CancelToken.source();

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(dataUrl, { cancelToken: source.token });

        if (isMounted) {
          // ✅ Ensure it's always an array
          const result = Array.isArray(response.data)
            ? response.data
            : Object.values(response.data);
          setData(result);
          setFetchError(null);
        }
      } catch (err) {
        if (isMounted) setFetchError(err.message);
      } finally {
        isMounted && setIsLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
      source.cancel();
    };
  }, [dataUrl]);

  return { data, fetchError, isLoading };
};

export default useAxiosFetch;
