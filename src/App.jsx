import { Routes, Route } from "react-router-dom";
import UserLayout from "./layouts/UserLayout/UserLayout.jsx";
import Home from "./pages/user/Home/Home";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<UserLayout />}>
        <Route index element={<Home />} />
      </Route>
    </Routes>
  );
}