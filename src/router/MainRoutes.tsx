import { Route, Routes } from "react-router-dom";
import LayoutSite from "../components/layout/LayoutSite";
import HomePage from "../components/pages/home/HomePage";
import Register from "../components/pages/auth/register/Register";
import Detail from "../components/pages/home/details/Detail";

const MainRoutes = () => {
  return (
    <Routes>
      <Route element={<LayoutSite />}>
        <Route path="/" element={<HomePage />} />
      </Route>

      <Route path="/register" element={<Register />} />
      <Route path="/detail" element={<Detail />} />
    </Routes>
  );
};

export default MainRoutes;
