import { LOGIN, LOGOUT, REGISTER } from "../actionTypes/actionAuthTypes";

const initialState = JSON.parse(localStorage.getItem("auth")) || {
  isLog: false,
  username: "",
  password: "",
  favorites: [],
};

export const reducerAuth = (state = initialState, action) => {
  switch (action.type) {
    case REGISTER:
      const registeredUser = {
        isLog: true,
        username: action.payload.username,
        password: action.payload.password,
        favorites: [],
      };
      localStorage.setItem("auth", JSON.stringify(registeredUser));
      return registeredUser;

    case LOGIN: {
      const newState = {
        isLog: true,
        username: action.payload.username,
        password: action.payload.password,
        favorites: action.payload.favorites || [],
      };
      localStorage.setItem("auth", JSON.stringify(newState));
      return newState;
    }

    case LOGOUT:
      localStorage.removeItem("auth");
      return {
        isLog: false,
        username: "",
        password: "",
        favorites: [],
      };

    default:
      return state;
  }
};
