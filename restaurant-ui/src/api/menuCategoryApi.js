import api from "./axiosInstance";

export const menuCategoryApi = {
  getAll: async () => {
    const response = await api.get("/MenuCategory");
    return response.data;
  },
  create: async (name) => {
    const response = await api.post("/MenuCategory", { name });
    return response.data;
  },
  update: async (id, data) => {
    const response = await api.put(`/MenuCategory/${id}`, data);
    return response.data;
  },
  delete: async (id) => {
    const response = await api.delete(`/MenuCategory/${id}`);
    return response.data;
  },
};
