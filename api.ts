/* // api.ts
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5001/api", // 👈 make sure this matches your backend
});

export const fetchProducts = async () => {
  const { data } = await api.get("/products");
  return data;
};
 */