import { useState, useCallback } from "react";
import { api } from "./config";
// Updated import path to the correct location

const useCarts = () => {
  const [carts, setCarts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCart = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get("/cart");
      setCarts(response.data.data);
      return response.data.data;
    } catch (error) {
      console.error("Error fetching products:", error);
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const addCart = useCallback(async payload => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.post("/cart", payload);

      fetchCart();
      return res.data.message;
    } catch (error) {
      console.error("Error fetching cart:", error);
      setError(error);
      return error.response?.data?.message || "Error adding to cart";
    } finally {
      setLoading(false);
    }
  }, []);

  const updateCart = useCallback(async payload => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.put("/cart", payload);

      fetchCart();
      return res.data.message;
    } catch (error) {
      console.error("Error fetching products:", error);
      setError(error);
      return error.response?.data?.message || "Error adding to cart";
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const removeCart = useCallback(async id => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.delete(`/cart/${id}`);
      console.log();

      if (res.status === 200) await fetchCart();
      return res.data.message;
    } catch (error) {
      console.error("Error fetching products:", error);
      setError(error);
      return error.response?.data?.message || "Error adding to cart";
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    carts,
    loading,
    error,
    fetchCart,
    addCart,
    updateCart,
    removeCart,
  };
};

export default useCarts;
