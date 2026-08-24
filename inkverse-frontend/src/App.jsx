import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Tattoos from "./pages/Tattoos";
import Artists from "./pages/Artists";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CustomerDashboard from "./pages/CustomerDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import BookAppointment from "./pages/BookAppointment";
import AdminDashboard from "./pages/AdminDashboard";
import AdminTattoos from "./pages/AdminTattoos";
import AdminArtists from "./pages/AdminArtists";
import AdminAppointments from "./pages/AdminAppointments";
import AdminCustomers from "./pages/AdminCustomers";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tattoos" element={<Tattoos />} />
        <Route path="/artists" element={<Artists />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <CustomerDashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/book"
  element={
    <ProtectedRoute>
      <BookAppointment />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin"
  element={
    <ProtectedRoute requiredRole="ADMIN">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/tattoos"
  element={
    <ProtectedRoute requiredRole="ADMIN">
      <AdminTattoos />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/artists"
  element={
    <ProtectedRoute requiredRole="ADMIN">
      <AdminArtists />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/appointments"
  element={
    <ProtectedRoute requiredRole="ADMIN">
      <AdminAppointments />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/customers"
  element={
    <ProtectedRoute>
      <AdminCustomers />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;