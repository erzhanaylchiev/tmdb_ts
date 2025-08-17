import { useState } from "react";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [isRegistered, setIsRegistered] = useState(false); // флаг регистрации

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Данные регистрации:", form);
    setIsRegistered(true);
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h1>Регистрация</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Имя"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Пароль"
            value={form.password}
            onChange={handleChange}
            required
          />

          {!isRegistered ? (
            <button type="submit">Зарегистрироваться</button>
          ) : (
            <div className="account-icon">
              <img
                src="https://lh3.googleusercontent.com/a/ACg8ocINhX3qPYgr94ZPdD1-uq0WMRhKr0uDNZiCXxNMjh2aEuO1Sh0=s360-c-no"
                alt="avatar"
              />
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Register;
