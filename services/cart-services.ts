import axios from "axios";

const BASE_URL = "http://localhost:5001"; // Make sure your Express server is running

export const fetchCartItems = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/cart`);
    console.log("API response data:", res.data);

    if (!Array.isArray(res.data)) {
      throw new Error("Expected an array but got something else.");
    }

    return res.data;
  } catch (error) {
    console.error("Failed to fetch cart items:", error);
    throw error; // Let React Query or the caller handle it
  }
};

export const addToCart = async ({
  product_id,
  quantity,
}: {
  product_id: number;
  quantity: number;
}) => {
  try {
    await axios.post(`${BASE_URL}/cart`, { product_id, quantity });
  } catch (error) {
    console.error("Error adding to cart:", error);
    throw error;
  }
};

export const updateCartItem = async ({
  id,
  quantity,
}: {
  id: number;
  quantity: number;
}) => {
  try {
    await axios.put(`${BASE_URL}/cart/${id}`, { quantity });
  } catch (error) {
    console.error("Error updating cart item:", error);
    throw error;
  }
};

export const deleteCartItem = async (id: number) => {
  try {
    await axios.delete(`${BASE_URL}/cart/${id}`);
  } catch (error) {
    console.error("Error deleting cart item:", error);
    throw error;
  }
};

export const clearCart = async () => {
  try {
    await axios.delete(`${BASE_URL}/cart`);
  } catch (error) {
    console.error("Error clearing cart:", error);
    throw error;
  }
};
