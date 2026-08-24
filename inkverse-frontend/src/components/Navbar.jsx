import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Navbar() {
  const { t, i18n } = useTranslation();

  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const handleLogout = () => {
  localStorage.removeItem("token");
  navigate("/login");
};

  let role = null;

  if (token) {
    try {
      const payload = JSON.parse(
        atob(token.split(".")[1])
      );

      role = payload.role;

    } catch (error) {
      console.error("NAVBAR TOKEN ERROR:", error);
    }
  }

  const isAdmin = role === "ADMIN";
  const isCustomer = role === "CUSTOMER";

  // Back button
 const isAdminDashboard =
  location.pathname === "/admin";

const noBackPages = [
  "/",
  "/login",
  "/register",
];

const showBackButton =
  !noBackPages.includes(location.pathname) &&
  !isAdminDashboard;

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
    localStorage.setItem("language", language);
  };

  return (
    <nav className="navbar">

      {/* BACK BUTTON */}

      {showBackButton && (
        <button
          type="button"
          className="navbar-back-button"
         onClick={() => {
  if (isAdmin) {
    navigate("/admin");
  } else {
    navigate("/");
  }
}}
          aria-label="Go to home"
        >
          ←
        </button>
      )}


      {/* LOGO */}

      <div className="logo">

        <Link to="/">
          InkVerse
        </Link>

      </div>


      {/* CUSTOMER NAVIGATION ONLY */}

      {!isAdmin && (
        <div className="nav-links">

          <Link to="/">
            {t("navbar.home")}
          </Link>

          <Link to="/tattoos">
            {t("navbar.tattoos")}
          </Link>

          <Link to="/artists">
            {t("navbar.artists")}
          </Link>


          {/* CUSTOMER ONLY */}

          {isCustomer && (
            <>
              <Link to="/book">
                {t("navbar.bookAppointment")}
              </Link>

              <Link to="/dashboard">
                {t("navbar.dashboard")}
              </Link>
            </>
          )}

        </div>
      )}


      {/* NAV ACTIONS */}

      <div className="nav-actions">

        <select
          value={i18n.language}
          onChange={(e) =>
            changeLanguage(e.target.value)
          }
        >

          <option value="en">
            🇬🇧 English
          </option>

          <option value="hi">
            🇮🇳 हिंदी
          </option>

          <option value="mr">
            🇮🇳 मराठी
          </option>

        </select>


        {/* LOGIN / REGISTER */}

        {!token ? (
  <>
    <Link to="/login">
      {t("navbar.login")}
    </Link>

    <Link to="/register">
      {t("navbar.register")}
    </Link>
  </>
) : (
  <button
    type="button"
    className="navbar-logout-button"
    onClick={handleLogout}
  >
    Logout
  </button>
)}

      </div>

    </nav>
  );
}

export default Navbar;