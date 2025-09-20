import { useSelector, useDispatch } from "react-redux";
import { removeFavorite } from "../redux/actions/actionFavorite";
import MovieCard from "../components/MovieCard";

function Favorites() {
  const favorites = useSelector((state) => state.Favorites.favorites);
  const dispatch = useDispatch();

  return (
    <div className="container mt-4">
      <h1>My Favorite Movies ❤️</h1>

      {favorites.length === 0 ? (
        <p className="text-muted mt-3">No favorite movies added yet.</p>
      ) : (
        <div className="row">
          {favorites.map((movie) => (
            <div className="col-md-3 mb-4 d-flex" key={movie.id}>
              <MovieCard
                movie={movie}
                isFavorite={true}
                onRemove={() => dispatch(removeFavorite(movie.id))}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
