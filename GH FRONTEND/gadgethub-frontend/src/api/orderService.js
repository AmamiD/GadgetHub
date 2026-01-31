import api from "../utils/axiosInstance";

export const createOrder = async (order) => {
  const res = await api.post("/orders", order);
  return res.data;
};

export const getOrderById = async (id) => {
  const res = await api.get(`/orders/${id}`);
  return res.data;
};

export const getMyOrders = async () => {
  const res = await api.get("/orders/my");
  return res.data;
};