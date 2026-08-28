import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import BookAnAppointment from "./pages/BookAnAppointment";
import Login from "./pages/Admin/Login";
import BarberDashboard from "./pages/Barbers/BarberDashboard";
import AdminDashboard from "./pages/Admin/AdminDashboard";
// import { supabase } from "./utils/supabase";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/book" element={<BookAnAppointment />} />
        <Route path="/login" element={<Login />} />
        <Route path="/barber/dashboard" element={<BarberDashboard />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
