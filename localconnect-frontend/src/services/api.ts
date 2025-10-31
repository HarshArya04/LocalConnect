import axios from "axios";

// later we’ll replace this with our real backend base URL
const api = axios.create({
  baseURL: "/", // root for now
  headers: { "Content-Type": "application/json" },
});

export async function fetchProviders() {
  // simulate API call to local JSON file
  const res = await api.get("/src/data/providers.json");
  return res.data;
}

export default api;
