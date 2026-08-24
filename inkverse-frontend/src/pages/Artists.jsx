import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import api from "../services/api";


function Artists() {
  const { t } = useTranslation();

  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchArtists();
  }, []);

  const fetchArtists = async () => {
    try {
      const response = await api.get("/artists");
      setArtists(response.data);
    } catch (error) {
      console.error("ARTIST API ERROR:", error);
      setError("Unable to load artists.");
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
    <main className="artists-page">

      <h1>{t("navbar.artists")}</h1>

      <div className="artist-grid">
        {artists.map((artist) => (
          <div className="artist-card" key={artist.id}>

            {artist.imageUrl && (
              <img
                src={artist.imageUrl}
                alt={artist.name}
              />
            )}

            <div className="artist-info">
              <h2>{artist.name}</h2>

              <p>
                <strong>Specialization:</strong>{" "}
                {artist.specialization}
              </p>

              <p>
                <strong>Experience:</strong>{" "}
                {artist.experience} years
              </p>

              <p>{artist.bio}</p>

              <p className={artist.available ? "available" : "unavailable"}>
                {artist.available
                  ? "Available"
                  : "Currently Unavailable"}
              </p>
            </div>

          </div>
        ))}
      </div>
    </main>
  );
}

export default Artists;