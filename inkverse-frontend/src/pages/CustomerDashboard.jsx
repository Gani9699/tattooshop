import { useEffect, useState } from "react";
import api from "../services/api";

function CustomerDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await api.get("/appointments/my");

      setAppointments(response.data);
    } catch (error) {
      console.error("APPOINTMENT ERROR:", error);

      setError(
        error.response?.data?.message ||
        "Unable to load your appointments."
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <h2 className="page-message">
        Loading your appointments...
      </h2>
    );
  }

  if (error) {
    return (
      <h2 className="page-message">
        {error}
      </h2>
    );
  }

  return (
    <main className="dashboard-page">


      <div className="dashboard-header">
        <h1>My Appointments</h1>
        <p>Manage and track your InkVerse appointments.</p>
      </div>

      {appointments.length === 0 ? (
        <div className="empty-state">
          <h2>No appointments yet</h2>
          <p>
            Book your first tattoo appointment with InkVerse.
          </p>
        </div>
      ) : (
        <div className="appointment-grid">

          {appointments.map((appointment) => (
            <div
              className="appointment-card"
              key={appointment.id}
            >

              <h2>
                {appointment.tattoo?.name || "Tattoo"}
              </h2>

              <p>
                <strong>Artist:</strong>{" "}
                {appointment.artist?.name || "N/A"}
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {appointment.appointmentDate}
              </p>

              <p>
                <strong>Time:</strong>{" "}
                {appointment.appointmentTime}
              </p>

              <p>
                <strong>Notes:</strong>{" "}
                {appointment.notes || "No notes"}
              </p>

              <div
                className={`appointment-status ${appointment.status?.toLowerCase()}`}
              >
                {appointment.status}
              </div>

            </div>
          ))}

        </div>
      )}

    </main>
  );
}

export default CustomerDashboard;