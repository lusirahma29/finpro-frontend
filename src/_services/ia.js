import { API } from "../_api";

// Upload IA
export const uploadIa = (formData) => {
  return API.post("/ia", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// Get IA milik user
export const getMyIa = () => {
  return API.get("/ia");
};

// Download IA
export const downloadIa = (id, type = 'original') => {
  return API.get(`/ia/${id}/download/${type}`, {
    responseType: 'blob',
  });
};


export const getAllIa = () => {
  return API.get("/admin/ia");
};

// Admin: Update status
export const updateIaStatus = (id, formData) => {
  return API.post(`/admin/ia/${id}/status`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};