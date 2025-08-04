import { Product } from "@/types/types";
import axios from "axios";

const BASE_URL = "http://localhost:5001/products";
const API_URL = "http://localhost:5001/products";

export const fetchProducts = async (): Promise<Product[]> => {
  const res = await axios.get<Product[]>(API_URL);
  return res.data;
};

export async function fetchProductById(id: number) {
  const res = await fetch(`http://localhost:5001/products/${id}`);
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json();
}
