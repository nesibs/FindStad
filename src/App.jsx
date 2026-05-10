import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Teams from "./pages/Teams";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AddStadium from "./pages/admin/AddStadium";
import StadiumList from "./pages/admin/StadiumList";
import StadiumsPage from "./pages/StadiumsPage";
import StadiumDetail from "./pages/StadiumDetail";

function AppContent() {
  const location = useLocation();

  const hideNavbar =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/add-stadium" element={<AddStadium />} />
        <Route path="/admin/stadiums" element={<StadiumList />} />
        <Route path="/stadiums" element={<StadiumsPage />} />
        <Route path="/stadiums/:type" element={<StadiumsPage />} />
        <Route path="/stadium/:id" element={<StadiumDetail />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
