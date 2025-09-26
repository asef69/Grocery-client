import axios from "axios";

export const api = axios.create({
  baseURL: "https://groceryhive.vercel.app/",
  headers: {
    "Content-Type": "application/json",
  },
});

export async function fetchProducts(params = {}) {
  const response = await api.get("/api/catalog/products/", { params });
  return response.data;
}

export async function fetchProductDetail(id) {
  const response = await api.get(`/api/catalog/products/${id}/`);
  return response.data;
}

export async function createOrder(payload) {
  const response = await api.post("/api/orders/", payload);
  return response.data;
}

export default api;