import { NavLink } from "react-router-dom";
import { logout } from "../redux/actions/actionAuth";
import { Navbar as BsNavbar, Nav, Container } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useContext } from "react";
import { LangContext } from "../Context/LangContext";
import { updateLanguage } from "../AxiosInstance/axiosInstance";

function Navbar() {
  const AuthData = useSelector((state) => state.Auth);
  const favorites = useSelector((state) => state.Favorites.favorites);
  const dispatch = useDispatch();
  const { contextLang, toggleLanguage } = useContext(LangContext);

  useEffect(() => {
    document.body.style.paddingTop = "56px";
    return () => {
      document.body.style.paddingTop = "0";
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('language', contextLang);
    updateLanguage(contextLang);
  }, [contextLang]);

  const texts = {
    EN: {
      home: "Home",
      favorites: "Favorites",
      login: "Login",
      register: "Register",
      logout: "Logout",
      brand: "Movies",
    },
    AR: {
      home: "الرئيسية",
      favorites: "المفضلة",
      login: "تسجيل دخول",
      register: "تسجيل حساب",
      logout: "تسجيل خروج",
      brand: "أفلام",
    },
  };

  return (
    <BsNavbar
      bg="dark"
      variant="dark"
      expand="lg"
      fixed="top"
      dir={contextLang === "AR" ? "rtl" : "ltr"}
    >
      <Container>
        <BsNavbar.Brand as={NavLink} to="/" className="px-4 text-info">
          {texts[contextLang].brand}
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BsNavbar.Collapse id="basic-navbar-nav">
          <Nav className={contextLang === "AR" ? "ms-auto" : "me-auto"}>
            <NavLink to="/" className="nav-link">
              {texts[contextLang].home}
            </NavLink>
            <NavLink to="/favorites" className="nav-link">
              {texts[contextLang].favorites}{" "}
              <span className="badge bg-success">{favorites.length}</span>
            </NavLink>
            <h3
              className="mt-1 ms-3 bg-warning text-black btn btn-bg-success nav-link"
              onClick={toggleLanguage}
            >
              {contextLang}
            </h3>
          </Nav>

          {AuthData.isLog ? (
            <Nav>
              <NavLink to="/" className="nav-link">
                <button
                  onClick={() => dispatch(logout())}
                  className="btn btn-link nav-link"
                >
                  {texts[contextLang].logout}
                </button>
              </NavLink>
            </Nav>
          ) : (
            <Nav>
              <NavLink to="/login" className="nav-link">
                <button className="btn btn-link nav-link">
                  {texts[contextLang].login}
                </button>
              </NavLink>
              <NavLink to="/register" className="nav-link">
                <button className="btn btn-link nav-link">
                  {texts[contextLang].register}
                </button>
              </NavLink>
            </Nav>
          )}
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}

export default Navbar;