const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch("http://localhost:5000/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    console.log("Ответ сервера:", data);
  } catch (err) {
    console.error("Ошибка регистрации:", err);
  }
};

export { handleSubmit };
