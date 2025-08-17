import { useState } from "react";
import { IoMdSearch } from "react-icons/io";
import { Link } from "react-router-dom";
import { useGetSearchQuery } from "../../../api/search";

const Header = () => {
  const [showRegister, setShowRegister] = useState(false);
  const [searchValue, setSearchValue] = useState<string>("");
  const { data: searchData } = useGetSearchQuery({
    query: searchValue,
    language: "en-En",
  });

  console.log(searchData);

  return (
    <div id="container">
      <div id="header">
        <div className="container">
          <div className="header">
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

            <div className="links">
              <a href="">Главная</a>
              <a href="">Фильмы</a>
              <a href="">TV шоу</a>
              <a href="">Inject</a>
            </div>

            <div className="search">
              <input
                onChange={(e) => useGetSearchQuery(e.target.value)}
                type="text"
                placeholder="Поиск фильмов, сериалов..."
              />
              <button>
                <IoMdSearch className="search-icon" />
              </button>
            </div>

            <div className="login-register">
              <button className="login-btn">Войти</button>
              <Link to="/register">
                <button
                  className="register-btn"
                  onClick={() => setShowRegister(true)}
                >
                  Регистрация
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {showRegister && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="bg-white p-6 rounded-2xl w-96 relative">
            <button
              className="absolute top-2 right-2 text-gray-500"
              onClick={() => setShowRegister(false)}
            >
              ✕
            </button>
            <h2 className="text-xl font-bold mb-4">Регистрация</h2>
            <form className="space-y-3">
              <input
                type="text"
                placeholder="Имя"
                className="w-full border p-2 rounded"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border p-2 rounded"
              />
              <input
                type="password"
                placeholder="Пароль"
                className="w-full border p-2 rounded"
              />
              <button
                type="submit"
                className="w-full bg-purple-600 text-white p-2 rounded hover:bg-purple-700"
              >
                Зарегистрироваться
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default Header;
