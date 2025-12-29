import { API } from "../_api";

// LOGIN
export const login = async ({ email, password }) => {
  try {
    const { data } = await API.post("/login", { email, password });
    return data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// LOGOUT
export const logout = async () => {
  try {
    const { data } = await API.post("/logout");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    return data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// GET USER
export const me = async () => {
  const { data } = await API.get("/me");
  return data;
};