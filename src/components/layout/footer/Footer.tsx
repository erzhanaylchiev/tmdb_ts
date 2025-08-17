import { AiFillInstagram } from "react-icons/ai";
import { FaTelegramPlane, FaVk, FaYoutube } from "react-icons/fa";
import { IoMdSend } from "react-icons/io";

const Footer = () => {
  return (
    <div id="container">
      <div className="container">
        <div className="footer">
          <div className="info1">
            <div className="header-logo">
              <svg
                className="logo"
                width="35"
                height="35"
                viewBox="1 1 24 24"
                fill="currentColor"
              >
                <path d="M18,4L20,8H17L15,4H13L15,8H12L10,4H8L10,8H7L5,4H3L5,8H2V10H22V8H20L18,4M2,12V22H22V12H2Z" />
              </svg>
              <h1 className="gradient-text">CinemaHub</h1>
            </div>
            <p>
              Ваш идеальный спутник в мире кино и сериалов. Откройте для себя
              новые горизонты развлечений.
            </p>
            <div className="info-btns">
              <button>
                <FaTelegramPlane />
              </button>
              <button>
                <FaVk />
              </button>
              <button>
                <FaYoutube />
              </button>
              <button>
                <AiFillInstagram />
              </button>
            </div>
          </div>
          <div className="info2">
            <h2>Навигация</h2>
            <p>Главная</p>
            <p>Новинки</p>
            <p>Топ 100</p>
            <p>Рекомендации</p>
            <p>Избранное</p>
          </div>
          <div className="info3">
            <h2>Категории</h2>
            <p>Фильмы</p>
            <p>Сериалы</p>
            <p>Документальные</p>
            <p>Мультфильмы</p>
            <p>Аниме</p>
          </div>
          <div className="info4">
            <h2>Жанры</h2>
            <p>Боевики</p>
            <p>Комедии</p>
            <p>Драмы</p>
            <p>Триллеры</p>
            <p>Фантастика</p>
          </div>
          <div className="info5">
            <h2>Будьте в курсе</h2>
            <p>
              Подпишитесь на новости и получайте информацию о новинках первыми
            </p>
            <div className="post">
              <input type="text" placeholder="Ваш email" />
              <button>
                <IoMdSend />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
