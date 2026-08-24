import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AdminDashboard() {

  const navigate = useNavigate();

  const [tattoos, setTattoos] = useState([]);
  const [artists, setArtists] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [customers, setCustomers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {

      const payload = JSON.parse(
        atob(token.split(".")[1])
      );

      if (payload.role !== "ADMIN") {
        navigate("/dashboard");
        return;
      }

      loadData();

    } catch (error) {

      console.error(
        "ADMIN TOKEN ERROR:",
        error
      );

      localStorage.removeItem("token");
      navigate("/login");
    }

  }, []);

  const loadData = async () => {

    try {

      setLoading(true);
      setError("");

      const [
        tattooResponse,
        artistResponse,
        appointmentResponse,
        customerResponse
      ] = await Promise.all([
        api.get("/tattoos"),
        api.get("/artists"),
        api.get("/appointments"),
        api.get("/users/customers")
      ]);

      setTattoos(tattooResponse.data);
      setArtists(artistResponse.data);
      setAppointments(appointmentResponse.data);
      setCustomers(customerResponse.data);

    } catch (error) {

      console.error(
        "ADMIN DATA ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
        error.response?.data ||
        "Unable to load admin dashboard data."
      );

    } finally {

      setLoading(false);

    }
  };

  const pendingAppointments =
    appointments.filter(
      (appointment) =>
        appointment.status === "PENDING"
    ).length;

  const confirmedAppointments =
    appointments.filter(
      (appointment) =>
        appointment.status === "CONFIRMED"
    ).length;

  const rejectedAppointments =
    appointments.filter(
      (appointment) =>
        appointment.status === "REJECTED"
    ).length;

  if (loading) {

    return (
      <main className="admin-dashboard">

        <div className="admin-loading">
          <h2>
            Loading Admin Dashboard...
          </h2>
        </div>

      </main>
    );
  }

  return (
    <main className="admin-dashboard">

      {/* HEADER */}

      <div className="admin-header">

        <div>

          <h1>
            Admin Dashboard
          </h1>

          <p>
            Welcome to the InkVerse Administration Panel
          </p>

        </div>

        <button
          className="admin-refresh-button"
          onClick={loadData}
        >
          Refresh
        </button>

      </div>


      {/* ERROR */}

      {error && (
        <div className="admin-error">
          {error}
        </div>
      )}


      {/* STATISTICS */}

      <section className="admin-stats">

        <div className="admin-stat-card">

          <div className="admin-stat-icon">
            🖋️
          </div>

          <div>
            <h3>
              Tattoos
            </h3>

            <strong>
              {tattoos.length}
            </strong>
          </div>

        </div>


        <div className="admin-stat-card">

          <div className="admin-stat-icon">
            🎨
          </div>

          <div>
            <h3>
              Artists
            </h3>

            <strong>
              {artists.length}
            </strong>
          </div>

        </div>


        <div className="admin-stat-card">

          <div className="admin-stat-icon">
            👥
          </div>

          <div>
            <h3>
              Customers
            </h3>

            <strong>
              {customers.length}
            </strong>
          </div>

        </div>


        <div className="admin-stat-card">

          <div className="admin-stat-icon">
            📅
          </div>

          <div>
            <h3>
              Appointments
            </h3>

            <strong>
              {appointments.length}
            </strong>
          </div>

        </div>

      </section>


      {/* APPOINTMENT STATUS */}

      <section className="admin-appointment-stats">

        <div className="status-card pending">

          <span>
            Pending
          </span>

          <strong>
            {pendingAppointments}
          </strong>

        </div>


        <div className="status-card confirmed">

          <span>
            Confirmed
          </span>

          <strong>
            {confirmedAppointments}
          </strong>

        </div>


        <div className="status-card rejected">

          <span>
            Rejected
          </span>

          <strong>
            {rejectedAppointments}
          </strong>

        </div>

      </section>


      {/* MANAGEMENT */}

      <section className="admin-management">

        <h2>
          Management
        </h2>


        <div className="admin-cards">

          {/* TATTOOS */}

          <div className="admin-card">

            <h2>
              Tattoo Management
            </h2>

            <p>
              Add, update and remove tattoos
              from the InkVerse catalog.
            </p>

            <p className="admin-count">
              {tattoos.length} tattoos
            </p>

            <button
              onClick={() =>
                navigate("/admin/tattoos")
              }
            >
              Manage Tattoos
            </button>

          </div>


          {/* ARTISTS */}

          <div className="admin-card">

            <h2>
              Artist Management
            </h2>

            <p>
              Manage tattoo artists and
              their availability.
            </p>

            <p className="admin-count">
              {artists.length} artists
            </p>

            <button
              onClick={() =>
                navigate("/admin/artists")
              }
            >
              Manage Artists
            </button>

          </div>


          {/* APPOINTMENTS */}

          <div className="admin-card">

            <h2>
              Appointment Management
            </h2>

            <p>
              Review customer bookings and
              confirm or reject appointments.
            </p>

            <p className="admin-count">
              {pendingAppointments} pending
            </p>

            <button
              onClick={() =>
                navigate("/admin/appointments")
              }
            >
              Manage Appointments
            </button>

          </div>


          {/* CUSTOMERS */}

          <div className="admin-card">

            <h2>
              Customer Management
            </h2>

            <p>
              View registered InkVerse customers.
            </p>

            <p className="admin-count">
              {customers.length} customers
            </p>

            <button
              onClick={() =>
                navigate("/admin/customers")
              }
            >
              View Customers
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}

export default AdminDashboard;