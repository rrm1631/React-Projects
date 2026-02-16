import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080", // local Spring Boot backend
  headers: { "Content-Type": "application/json" },
});

// JWT Interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
