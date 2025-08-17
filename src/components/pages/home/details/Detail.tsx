import { useEffect, useState } from "react";
import { useGetWelcomeQuery } from "../../../../api/welcome";

const Detail = () => {
  const { data: welcomeData } = useGetWelcomeQuery();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!welcomeData?.results || welcomeData.results.length === 0) return;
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
                          url(https://image.tmdb.org/t/p/original${item.poster_path})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "730px",
      }}
    ></div>
  );
};

export default Detail;
