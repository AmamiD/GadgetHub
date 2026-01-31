import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7142/api",
  withCredentials: true, // ✅ REQUIRED for session auth
});

export default api;
