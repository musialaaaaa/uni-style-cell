import { useState, useCallback } from "react";
import { api } from "./config";
// Updated import path to the correct location

const useOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [myOrders, setMyOrders] = useState([]);

  const addOrder = useCallback(async payload => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.post("/order", payload);
      return res.data;
    } catch (error) {
      console.error("Error fetching products:", error);
      setError(error);
      return error.response?.data?.message || "Error adding to cart";
    } finally {
      setLoading(false);
    }
  }, []);
  const fetchMyOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get("/order/my-orders", {
        params: {
          page: 0,
          limit: 1000, // Giới hạn số lượng đơn hàng trả về
        },
      });
      setMyOrders(response.data.data.items);
      return response.data.data.items;
    } catch (error) {
      console.error("Error fetching products:", error);
      setError(error);
      return error.response?.data?.message || "Error adding to cart";
    } finally {
      setLoading(false);
    }
  }, []);
  return {
    myOrders,
    loading,
    error,
    addOrder,
    fetchMyOrders,
  };
};

export default useOrders;
