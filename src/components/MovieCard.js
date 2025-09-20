import React from "react";
import { Card, Button } from "react-bootstrap";
import { useHistory } from "react-router-dom";

function MovieCard({ movie, isFavorite, onAdd, onRemove }) {
  const history = useHistory();

  return (
    <Card className="movie-card h-100">
      {" "}
      <Card.Img
        variant="top"
        src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
        className="movie-card-img"
      />
      <Card.Body className="movie-card-body d-flex flex-column">
        <div className="mb-3">
          <Card.Title className="movie-card-title">{movie.title}</Card.Title>
          <Card.Text className="movie-card-text">
            {movie.overview
              ? movie.overview.substring(0, 60) + "..."
              : "No description available"}
          </Card.Text>
          <p className="movie-card-rating">
            ⭐ {movie.vote_average} | {movie.release_date}
          </p>
        </div>

        <div className="mt-auto d-flex justify-content-between">
          <Button
            variant="primary"
            size="sm"
            onClick={() => history.push(`/movie/${movie.id}`)}
          >
            Details
          </Button>

          {isFavorite ? (
            <Button variant="danger" size="sm" onClick={onRemove}>
              Remove Favorite
            </Button>
          ) : (
            <Button variant="success" size="sm" onClick={onAdd}>
              Add to Favorite
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
