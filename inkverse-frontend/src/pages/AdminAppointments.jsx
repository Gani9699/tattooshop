import { useEffect, useState } from "react";
import api from "../services/api";


function AdminAppointments() {

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/appointments");

      setAppointments(response.data);

    } catch (err) {

      console.error(
        "LOAD APPOINTMENTS ERROR:",
        err
      );

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to load appointments."
      );

    } finally {
      setLoading(false);
    }
  };

  const confirmAppointment = async (id) => {

    try {

      await api.put(
        `/appointments/${id}/confirm`
      );

      setMessage(
        "Appointment confirmed successfully."
      );

      loadAppointments();

    } catch (err) {

      console.error(
        "CONFIRM ERROR:",
        err
      );

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to confirm appointment."
      );
    }
  };

  const rejectAppointment = async (id) => {

    try {

      await api.put(
        `/appointments/${id}/reject`
      );

      setMessage(
        "Appointment rejected."
      );

      loadAppointments();

    } catch (err) {

      console.error(
        "REJECT ERROR:",
        err
      );

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to reject appointment."
      );
    }
  };

  const deleteAppointment = async (id) => {

    const confirmed =
      window.confirm(
        "Are you sure you want to delete this appointment?"
      );

    if (!confirmed) {
      return;
    }

    try {

      await api.delete(
        `/appointments/${id}`
      );

      setMessage(
        "Appointment deleted successfully."
      );

      loadAppointments();

    } catch (err) {

      console.error(
        "DELETE APPOINTMENT ERROR:",
        err
      );

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to delete appointment."
      );
    }
  };

  const formatTime = (time) => {

    if (!time) {
      return "";
    }

    const [hours, minutes] =
      time.split(":");

    const date = new Date();

    date.setHours(
      Number(hours),
      Number(minutes),
      0,
      0
    );

    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getDurationText = (minutes) => {

    if (!minutes) {
      return "Not configured";
    }

    if (minutes < 60) {
      return `${minutes} minutes`;
    }

    const hours = Math.floor(
      minutes / 60
    );

    const remainingMinutes =
      minutes % 60;

    if (remainingMinutes === 0) {
      return `${hours} ${
        hours === 1 ? "hour" : "hours"
      }`;
    }

    return `${hours} ${
      hours === 1 ? "hour" : "hours"
    } ${remainingMinutes} minutes`;
  };

  if (loading) {

    return (
      <main className="admin-appointments-page">
        
        <h2>
          Loading appointments...
        </h2>
      </main>
    );
  }

  return (
    <main className="admin-appointments-page">

      <div className="admin-page-header">

        <h1>
          Manage Appointments
        </h1>

        <p>
          Review and manage customer bookings.
        </p>

      </div>


      {error && (
        <div className="booking-error">
          {error}
        </div>
      )}

      {message && (
        <div className="booking-success">
          {message}
        </div>
      )}


      {appointments.length === 0 ? (

        <div className="admin-empty">

          <h2>
            No appointments found
          </h2>

          <p>
            Customer appointments will
            appear here.
          </p>

        </div>

      ) : (

        <div className="admin-appointments-list">

          {appointments.map(
            (appointment) => {

              const tattoo =
                appointment.tattoo;

              const customer =
                appointment.customer;

              const artist =
                appointment.artist;

              return (
                <div
                  className="admin-appointment-card"
                  key={appointment.id}
                >

                  <div className="appointment-header">

                    <h2>
                      Appointment #{appointment.id}
                    </h2>

                    <span
                      className={`status ${appointment.status?.toLowerCase()}`}
                    >
                      {appointment.status}
                    </span>

                  </div>


                  <div className="appointment-details">

                    <div>
                      <strong>
                        Customer
                      </strong>

                      <p>
                        {customer?.firstName}{" "}
                        {customer?.lastName}
                      </p>

                      <p>
                        {customer?.email}
                      </p>

                      <p>
                        {customer?.phoneNumber}
                      </p>
                    </div>


                    <div>
                      <strong>
                        Artist
                      </strong>

                      <p>
                        {artist?.name}
                      </p>

                      <p>
                        {artist?.specialization}
                      </p>
                    </div>


                    <div>
                      <strong>
                        Tattoo
                      </strong>

                      <p>
                        {tattoo?.name}
                      </p>

                      <p>
                        Category:{" "}
                        {tattoo?.category}
                      </p>

                      <p>
                        Duration:{" "}
                        {getDurationText(
                          tattoo?.durationMinutes
                        )}
                      </p>

                      <p>
                        Price: ₹{tattoo?.price}
                      </p>
                    </div>


                    <div>
                      <strong>
                        Appointment
                      </strong>

                      <p>
                        Date:{" "}
                        {appointment.appointmentDate}
                      </p>

                      <p>
                        Time:{" "}
                        {formatTime(
                          appointment.appointmentTime
                        )}
                      </p>
                    </div>

                  </div>


                  {appointment.notes && (

                    <div className="appointment-notes">

                      <strong>
                        Customer Notes
                      </strong>

                      <p>
                        {appointment.notes}
                      </p>

                    </div>

                  )}


                  <div className="appointment-actions">

                    {appointment.status ===
                      "PENDING" && (

                      <>
                        <button
                          className="confirm-button"
                          onClick={() =>
                            confirmAppointment(
                              appointment.id
                            )
                          }
                        >
                          Confirm
                        </button>

                        <button
                          className="reject-button"
                          onClick={() =>
                            rejectAppointment(
                              appointment.id
                            )
                          }
                        >
                          Reject
                        </button>
                      </>

                    )}

                    <button
                      className="delete-button"
                      onClick={() =>
                        deleteAppointment(
                          appointment.id
                        )
                      }
                    >
                      Delete
                    </button>

                  </div>

                </div>
              );
            }
          )}

        </div>

      )}

    </main>
  );
}

export default AdminAppointments;