import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import api from "../services/api";

function Tattoos() {
  const { t } = useTranslation();

  const [tattoos, setTattoos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTattoos();
  }, []);

  const fetchTattoos = async () => {
    try {
      const response = await api.get("/tattoos");
      setTattoos(response.data);
    } catch (error) {
      console.error(error);
      setError("Unable to load tattoos.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2 className="page-message">{t("common.loading")}</h2>;
  }

  if (error) {
    return <h2 className="page-message">{error}</h2>;
  }

  return (
    <main className="tattoos-page">
 
      <h1>{t("navbar.tattoos")}</h1>

      <div className="tattoo-grid">
        {tattoos.map((tattoo) => (
          <div className="tattoo-card" key={tattoo.id}>
            
            <img
              src={tattoo.imageUrl}
              alt={tattoo.name}
            />

            <div className="tattoo-info">
              <h2>{tattoo.name}</h2>

              <p>{tattoo.description}</p>

              <p>
                <strong>Category:</strong> {tattoo.category}
              </p>

              <p>
                <strong>Price:</strong> ₹{tattoo.price}
              </p>

              <button>
                {t("home.bookNow")}
              </button>
            </div>

          </div>
        ))}
      </div>
    </main>
  );
}

export default Tattoos;