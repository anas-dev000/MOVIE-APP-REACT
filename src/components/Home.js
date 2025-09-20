import { useEffect, useState, useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../redux/actions/actionFavorite";
import MySpinner from "./MySpinner";
import MovieCard from "./MovieCard";
import { getMovies } from "../redux/actions/movieAction";
import { Form, Button } from "react-bootstrap";
import { LangContext } from "../Context/LangContext";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const { contextLang } = useContext(LangContext);

  const dispatch = useDispatch();
  const movies = useSelector((state) => state.Movies.list);
  const favorites = useSelector((state) => state.Favorites.favorites);
  const loader = useSelector((state) => state.Loader.loader);

  useEffect(() => {
    dispatch(getMovies(searchQuery, page));
  }, [dispatch, searchQuery, page, contextLang]);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setPage(1);
  };

  const handleNext = () => setPage((prev) => prev + 1);
  const handlePrev = () => setPage((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="container mt-4">
      <Form.Control
        type="text"
        placeholder="Search movies..."
        value={searchQuery}
        onChange={handleSearch}
        className="mb-3"
        dir={contextLang === "AR" ? "rtl" : "ltr"}
      />

      {loader ? (
        <MySpinner />
      ) : (
        <div className="row">
          {movies.map((movie) => {
            const isFavorite = favorites.some((fav) => fav.id === movie.id);
            return (
              <div className="col-md-3 mb-4 d-flex" key={movie.id}>
                <MovieCard
                  movie={movie}
                  isFavorite={isFavorite}
                  onAdd={() => dispatch(addFavorite(movie))}
                  onRemove={() => dispatch(removeFavorite(movie.id))}
                />
              </div>
            );
          })}
        </div>
      )}

      <div className="d-flex justify-content-center mb-3 p-3">
        <Button className="m-3 btn-danger" onClick={handlePrev}>
          Prev
        </Button>
        <Button className="m-3 btn-success" onClick={handleNext}>
          Next
        </Button>
      </div>
    </div>
  );
}

export default Home;
