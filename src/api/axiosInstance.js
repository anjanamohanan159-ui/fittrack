import axios from "axios";

const instance = axios.create({
baseURL: "https://fittrack-server-sscp.onrender.com",
  timeout: 6000,
});

// Common API error handling
instance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      const status = error.response.status;

      if (status === 401) {
        console.log("Unauthorized Access");
      } else if (status === 404) {
        console.log("API not found");
      } else if (status >= 500) {
        console.log("Something went wrong on the server");
      }
    } else if (error.request) {
      console.log("No response from the server. Check whether JSON Server is running.");
    } else {
      console.log("Error:", error.message);
    }

    return Promise.reject(error);
  }
);

export default instance;
