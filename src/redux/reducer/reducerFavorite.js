import { ADD, REMOVE, RESET } from "../actionTypes/actionFavoriteTypes";

const auth = JSON.parse(localStorage.getItem("auth"));

const initialState = {
  favorites: auth?.favorites || [],
};

export const favoritesReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD: {
      if (state.favorites.find((movie) => movie.id === action.payload.id)) {
        return state;
      }
      const updatedFavorites = [...state.favorites, action.payload];

      const auth = JSON.parse(localStorage.getItem("auth"));
      if (auth) {
        auth.favorites = updatedFavorites;
        localStorage.setItem("auth", JSON.stringify(auth));
      }

      return { ...state, favorites: updatedFavorites };
    }

    case REMOVE: {
      const updatedFavorites = state.favorites.filter(
        (movie) => movie.id !== action.payload
      );

      const auth = JSON.parse(localStorage.getItem("auth"));
      if (auth) {
        auth.favorites = updatedFavorites;
        localStorage.setItem("auth", JSON.stringify(auth));
      }

      return { ...state, favorites: updatedFavorites };
    }

    case RESET:
      return initialState;

    default:
      return state;
  }
};
