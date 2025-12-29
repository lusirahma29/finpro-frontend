import { API } from "../_api";

export const submitLoa = (data) => {
  return API.post("/loa", data);
};

export const getMyLoa = () => {
  return API.get("/loa");
};
