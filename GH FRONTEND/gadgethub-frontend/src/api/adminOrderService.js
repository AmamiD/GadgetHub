import api from "../utils/axiosInstance";

export const getPendingOrders = async () => (await api.get("/admin/orders/pending")).data;

export const requestQuotations = async (orderId) =>
  (await api.post(`/admin/orders/${orderId}/request-quotations`)).data;

export const getOrderDetails = async (orderId) =>
  (await api.get(`/admin/orders/${orderId}/details`)).data; 

export const getQuotations = async (orderId) =>
  (await api.get(`/admin/orders/${orderId}/quotations`)).data;

export const confirmQuotation = async (orderId, payload) =>
  (await api.post(`/admin/orders/${orderId}/confirm-quotation`, payload)).data;

export const getConfirmedOrders = async () =>
  (await api.get(`/admin/orders/confirmed`)).data;
