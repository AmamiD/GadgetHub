import api from "../utils/axiosInstance";

export const getQuotationRequests = async () => {
  const res = await api.get("/distributor/quotation-requests");
  return res.data;
};

export const submitQuotation = async (data) => {
  const res = await api.post("/distributor/submit-quotation", data);
  return res.data;
};

export const getOrderStatus = async (orderId) => {
  const res = await api.get(`/distributor/order-status/${orderId}`);
  return res.data;
};

export const getAssignedOrders = async () => {
  const res = await api.get("/distributor/assigned-orders");
  return res.data;
};

export const confirmOrder = async (data) => {
  const res = await api.post("/distributor/confirm-order", data);
  return res.data;
};
