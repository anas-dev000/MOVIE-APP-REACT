import { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { login } from "../redux/actions/actionAuth";
import { useHistory } from "react-router-dom";
import { addFavorite } from "../redux/actions/actionFavorite";

function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const dispatch = useDispatch();
  const history = useHistory();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("auth"));

    if (
      savedUser &&
      savedUser.username === formData.username &&
      savedUser.password === formData.password
    ) {
      dispatch(login(savedUser)); // authAction file
      if (savedUser.favorites) {
        savedUser.favorites.forEach((fav) => dispatch(addFavorite(fav)));
      }
      history.push("/");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ width: "350px" }} className="p-4 shadow-lg">
        <h3 className="text-center mb-4 text-success">Login</h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formUsername">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              size="sm"
              placeholder="Enter username"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              size="sm"
              placeholder="Enter password"
              required
            />
          </Form.Group>

          <div className="d-grid">
            <Button
              type="submit"
              variant="success"
              className="btn btn-success w-100"
            >
              Login
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
}

export default Login;
