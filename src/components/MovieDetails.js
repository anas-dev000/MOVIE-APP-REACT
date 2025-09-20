// MovieDetails.js
import { useState, useEffect, useContext } from "react";
import { useSelector } from "react-redux";
import { Card, Row, Col, ListGroup } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { axiosInstance } from "../AxiosInstance/axiosInstance";
import MySpinner from "./MySpinner";
import { LangContext } from "../Context/LangContext";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState({});
  const { contextLang } = useContext(LangContext);
  const loader = useSelector((state) => state.Loader.loader);

  useEffect(() => {
    axiosInstance
      .get(`/movie/${id}`)
      .then((res) => setMovie(res.data))
      .catch((err) => console.log(err));
  }, [id, contextLang]);

  const texts = {
    EN: {
      title: "Movie Details",
      releaseDate: "Release Date",
      rating: "Rating",
      popularity: "Popularity",
      language: "Language",
    },
    AR: {
      title: "تفاصيل الفيلم",
      releaseDate: "تاريخ الإصدار",
      rating: "التقييم",
      popularity: "الشعبية",
      language: "اللغة",
    },
  };

  return (
    <div
      className="bg-dark text-white min-vh-100 py-4"
      dir={contextLang === "AR" ? "rtl" : "ltr"}
    >
      <div className="container">
        <h1 className="mb-4">{texts[contextLang].title}</h1>

        {loader ? (
          <MySpinner />
        ) : (
          <Card className="bg-secondary text-white border-0">
            <Row>
              <Col md={4}>
                <Card.Img
                  variant="top"
                  src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                  alt={movie.title}
                  className="img-fluid"
                />
              </Col>
              <Col md={8}>
                <Card.Body>
                  <Card.Title className="display-4">{movie.title}</Card.Title>
                  <Card.Text className="lead">{movie.overview}</Card.Text>
                  <ListGroup variant="flush" className="bg-secondary">
                    <ListGroup.Item className="bg-secondary text-white">
                      {texts[contextLang].releaseDate}: {movie.release_date}
                    </ListGroup.Item>
                    <ListGroup.Item className="bg-secondary text-white">
                      {texts[contextLang].rating}: {movie.vote_average} / 10
                    </ListGroup.Item>
                    <ListGroup.Item className="bg-secondary text-white">
                      {texts[contextLang].popularity}: {movie.popularity}
                    </ListGroup.Item>
                    <ListGroup.Item className="bg-secondary text-white">
                      {texts[contextLang].language}: {movie.original_language}
                    </ListGroup.Item>
                  </ListGroup>
                </Card.Body>
              </Col>
            </Row>
          </Card>
        )}
      </div>
    </div>
  );
}

export default MovieDetails;
