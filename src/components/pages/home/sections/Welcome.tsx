import { useEffect, useState } from "react";
import { useGetWelcomeQuery } from "../../../../api/welcome";
import { FaPlay, FaStar } from "react-icons/fa";

const Welcome = () => {
  const { data: welcomeData } = useGetWelcomeQuery();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!welcomeData?.results || welcomeData.results.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex + 1 >= welcomeData.results.length ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [welcomeData]);

  if (!welcomeData?.results || welcomeData.results.length === 0) {
    return <div>Загрузка...</div>;
  }

  const item = welcomeData.results[currentIndex];

  return (
    <div
      className="banner"
      style={{
        backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.2)), 
                          url(https://image.tmdb.org/t/p/original${item.backdrop_path})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background-image 1s ease-in-out",
      }}
    >
      <div className="banner-overlay">
        <div className="banner-content">
          <div className="banner-info">
            <div className="tags">
              <span className="span1">Фильм</span>
              <span className="span2">{item.adult ? "18+" : "PG"}</span>
              <span className="span3">{item.release_date?.slice(0, 4)}</span>
              <span className="span4">
                {item.original_language?.toUpperCase()}
              </span>
              <span className="span5">2ч 15мин</span>
            </div>
            <h1>{item.title}</h1>
            <p>{item.overview}</p>
            <div className="ratings">
              <span className="rating-main">
                {item.vote_average.toFixed(1)}
              </span>
              <span className="rating-imdb">
                🎬 {item.vote_average.toFixed(1)}
              </span>
              <span className="rating-kinopoisk">
                ⭐ {(item.vote_average - 0.7).toFixed(1)}
              </span>
            </div>
            <div className="buttons">
              <button className="btn-primary">
                <FaPlay />
                Перейти к фильму
              </button>
              <button className="btn-secondary">
                <FaStar /> В избранное
              </button>
            </div>
          </div>
          <div className="banner-poster">
            <img
              src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
              alt={item.title}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
