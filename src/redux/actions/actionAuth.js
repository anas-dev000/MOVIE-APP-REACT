import { LOGOUT, LOGIN, REGISTER } from "../actionTypes/actionAuthTypes";

export const register = (userData) => {
  localStorage.setItem("auth", JSON.stringify(userData));
  return { type: REGISTER, payload: userData };
};

export const login = (userData) => {
  return { type: LOGIN, payload: userData };
};

export const logout = () => {
  localStorage.removeItem("auth");
  return { type: LOGOUT };
};
