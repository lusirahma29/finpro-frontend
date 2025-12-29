import { API } from "../_api";

// Upload MoA
export const uploadMoa = (formData) => {
  return API.post("/moa", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// Get MoA milik user
export const getMyMoa = () => {
  return API.get("/moa");
};

// Download MoA
export const downloadMoa = (id, type = 'original') => {
  return API.get(`/moa/${id}/download/${type}`, {
    responseType: 'blob',
  });
};

// Admin: Get all MoA
export const getAllMoa = () => {
  return API.get("/admin/moa");
};

// Admin: Update status
export const updateMoaStatus = (id, formData) => {
  return API.post(`/admin/moa/${id}/status`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};