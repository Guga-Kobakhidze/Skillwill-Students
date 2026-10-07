import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/home-page";
import Login from "./pages/login";
import GuardPath from "./layouts/guard-path";
import MainLayout from "./layouts/main-layout";

const Router = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <GuardPath pathName="home">
            <MainLayout />
          </GuardPath>
        }
      >
        <Route index element={<HomePage />} />
      </Route>
      <Route
        path="/login"
        element={
          <GuardPath pathName="login">
            <Login />
          </GuardPath>
        }
      />
    </Routes>
  );
};

export default Router;
