import { combineReducers } from "redux";
import { reducerAuth } from "./reducerAuth";
import { favoritesReducer } from "../reducer/reducerFavorite";
import LoaderReducer from "./LoaderReducer";
import MoviesReducer from "./reducerMovies";

const rootReducer = combineReducers({
  Auth: reducerAuth,
  Favorites: favoritesReducer,
  Loader: LoaderReducer,
  Movies: MoviesReducer,
});


export default rootReducer;
