import { useTranslation } from "react-i18next";

function Home() {
  const { t } = useTranslation();

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>{t("home.title")}</h1>

          <p>{t("home.subtitle")}</p>

          <div className="hero-buttons">
            <button>
              {t("home.exploreTattoos")}
            </button>

            <button>
              {t("home.bookNow")}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;