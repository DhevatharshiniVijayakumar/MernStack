import axios from "axios";

const allowedDomains = [
  "jsonplaceholder.typicode.com"
];

const axiosInstance = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json"
  }
});

axiosInstance.interceptors.request.use(
  (config) => {
    const requestURL = new URL(
      config.url,
      config.baseURL
    );

    if (!allowedDomains.includes(requestURL.hostname)) {
      throw new Error("Domain not allowed!");
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;