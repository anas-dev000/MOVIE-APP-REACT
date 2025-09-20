import { ADD, REMOVE, RESET } from "../actionTypes/actionFavoriteTypes";

export const addFavorite = (movie) => {
  return {
    type: ADD,
    payload: movie,
  };
};

export const removeFavorite = (id) => {
  return {
    type: REMOVE,
    payload: id,
  };
};

export const resetFavorites = () => {
  return {
    type: RESET,
  };
};
