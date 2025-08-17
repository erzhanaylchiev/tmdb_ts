import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { MdArrowRightAlt } from "react-icons/md";
import { useGetTopratedQuery } from "../../../../api/topRated";
import { Link } from "react-router-dom";

const TopRated = () => {
  const { data: topratedData } = useGetTopratedQuery();
  const [isOn, setIsOn] = useState(false);
  const [active, setActive] = useState("day");

  return (
    <div id="container">
      <div className="container">
        <div className="trending">
          <div className="theme-btns">
            <div className="theme">
              <h1 className="theme-h1">Top Rated</h1>
              <p>Highest rated content by critics and audiences</p>
            </div>
            <div className="btns">
              <div className="up-down_btn">
                ⭐️
                {isOn ? (
                  <>
                    <h3>Высокий</h3>
                    <MdArrowRightAlt
                      style={{ color: "#bdbebf", fontSize: "23px" }}
                    />
                    <h3>Низкий</h3>
                  </>
                ) : (
                  <>
                    <h3>Низкий</h3>
                    <MdArrowRightAlt
                      style={{ color: "#bdbebf", fontSize: "23px" }}
                    />
                    <h3>Высокий</h3>
                  </>
                )}
                <div
                  className={`toggle-switch ${isOn ? "on" : ""}`}
                  onClick={() => setIsOn(!isOn)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="switch" />
                </div>
              </div>

              <div className="day-week_btn">
                <button
                  className={
                    active === "day" ? "toggle-btn active" : "toggle-btn"
                  }
                  onClick={() => setActive("day")}
                >
                  Today
                </button>
                <button
                  className={
                    active === "week" ? "toggle-btn active" : "toggle-btn"
                  }
                  onClick={() => setActive("week")}
                >
                  This Week
                </button>
              </div>
            </div>
          </div>

          <Swiper
            modules={[Autoplay]}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            spaceBetween={20}
            slidesPerView={4}
            grabCursor={true}
            simulateTouch={true}
            style={{ padding: "20px 0" }}
          >
            {topratedData?.results?.map((item) => (
              <SwiperSlide key={item.id}>
                <Link to="/detail">
                  <div className="movie-card">
                    <div className="movie-poster-container">
                      <img
                        loading="lazy"
                        className="movie-poster"
                        src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                        alt={item.title}
                      />
                    </div>
                    <div className="movie-content">
                      <h2 className="movie-title">{item.title || item.name}</h2>
                      <p className="movie-date">
                        {item.release_date || item.first_air_date || "—"}
                      </p>
                      <p className="movie-description">
                        {item.overview
                          ? item.overview.slice(0, 100) + "..."
                          : "Описание отсутствует"}
                      </p>
                      <div className="movie-footer">
                        <span className="movie-type">
                          {item.media_type?.toUpperCase() || "MOVIE"}
                        </span>
                        <span className="movie-rating">
                          {item.vote_average?.toFixed(1) || "—"}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default TopRated;
