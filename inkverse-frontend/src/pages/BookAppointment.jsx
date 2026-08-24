import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import api from "../services/api";


function BookAppointment() {
  const { t } = useTranslation();

  const [tattoos, setTattoos] = useState([]);
  const [artists, setArtists] = useState([]);

  const [tattooId, setTattooId] = useState("");
  const [artistId, setArtistId] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [availableSlots, setAvailableSlots] = useState([]);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // LOAD TATTOOS AND ARTISTS
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);

      const [tattooResponse, artistResponse] =
        await Promise.all([
          api.get("/tattoos"),
          api.get("/artists"),
        ]);

      setTattoos(tattooResponse.data);
      setArtists(artistResponse.data);

    } catch (err) {
      console.error("BOOKING DATA ERROR:", err);

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to load tattoos and artists."
      );
    } finally {
      setLoading(false);
    }
  };

  // LOAD AVAILABLE TIME SLOTS
  const loadAvailableSlots = async (artist, tattoo, date) => {

  if (!artist || !tattoo || !date) {
    setAvailableSlots([]);
    return;
  }

  try {
    setLoadingSlots(true);
    setError("");
    setAppointmentTime("");
    setAvailableSlots([]);

    const response = await api.get(
      "/appointments/availability",
      {
        params: {
          artistId: artist,
          tattooId: tattoo,
          date: date,
        },
      }
    );

    console.log("AVAILABLE SLOTS:", response.data);

    setAvailableSlots(
      response.data.availableSlots || []
    );

  } catch (err) {

    console.error("AVAILABILITY ERROR:", err);

    setError(
      err.response?.data?.message ||
      err.response?.data ||
      "Unable to load available times."
    );

  } finally {
    setLoadingSlots(false);
  }
};

  // BOOK APPOINTMENT
  const handleSubmit = async (e) => {

    e.preventDefault();

    setMessage("");
    setError("");

    if (!artistId) {
      setError("Please select an artist.");
      return;
    }

    if (!tattooId) {
      setError("Please select a tattoo.");
      return;
    }

    if (!appointmentDate) {
      setError("Please select a date.");
      return;
    }

    if (!appointmentTime) {
      setError("Please select an available time.");
      return;
    }

    try {

      const formData = new URLSearchParams();

      formData.append(
        "artistId",
        artistId
      );

      formData.append(
        "tattooId",
        tattooId
      );

      formData.append(
        "appointmentDate",
        appointmentDate
      );

      formData.append(
        "appointmentTime",
        appointmentTime
      );

      formData.append(
        "notes",
        notes
      );

      const response = await api.post(
        "/appointments",
        formData,
        {
          headers: {
            "Content-Type":
              "application/x-www-form-urlencoded",
          },
        }
      );

      console.log(
        "APPOINTMENT RESPONSE:",
        response.data
      );

      setMessage(
        "Appointment booked successfully! Your appointment is pending confirmation."
      );

      // RESET FORM
      setTattooId("");
      setArtistId("");
      setAppointmentDate("");
      setAppointmentTime("");
      setNotes("");
      setAvailableSlots([]);

    } catch (err) {

      console.error(
        "BOOKING ERROR:",
        err
      );

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to book appointment."
      );
    }
  };

  if (loading) {

    return (
      <main className="booking-page">
        

        <div className="booking-card">

          <h2>
            Loading...
          </h2>

        </div>

      </main>
    );
  }

  return (
    <main className="booking-page">

      <div className="booking-header">

        <h1>
          {t("booking.title")}
        </h1>

        <p>
          {t("booking.subtitle")}
        </p>

      </div>

      <form
        className="booking-form"
        onSubmit={handleSubmit}
      >

        {/* TATTOO */}

        <div className="form-group">

          <label>
            {t("booking.tattoo")}
          </label>

          <select
            value={tattooId}
           onChange={(e) => {

  const value = e.target.value;

  setTattooId(value);
  setAppointmentTime("");
  setAvailableSlots([]);

  if (
    value &&
    artistId &&
    appointmentDate
  ) {
    loadAvailableSlots(
      artistId,
      value,
      appointmentDate
    );
  }

}}
            required
          >

            <option value="">
              Select a tattoo
            </option>

            {tattoos.map((tattoo) => (

              <option
                key={tattoo.id}
                value={tattoo.id}
              >
                {tattoo.name}
              </option>

            ))}

          </select>

        </div>


        {/* ARTIST */}

        <div className="form-group">

          <label>
            {t("booking.artist")}
          </label>

          <select
            value={artistId}
            onChange={(e) => {

              const value =
                e.target.value;

              setArtistId(value);

              setAppointmentTime("");

              setAvailableSlots([]);

              if (
  value &&
  tattooId &&
  appointmentDate
) {
  loadAvailableSlots(
    value,
    tattooId,
    appointmentDate
  );
}

            }}
            required
          >

            <option value="">
              Select an artist
            </option>

            {artists
              .filter(
                (artist) =>
                  artist.available === true
              )
              .map((artist) => (

                <option
                  key={artist.id}
                  value={artist.id}
                >
                  {artist.name}
                </option>

              ))}

          </select>

        </div>


        {/* DATE */}

        <div className="form-group">

          <label>
            {t("booking.date")}
          </label>

          <input
            type="date"
            value={appointmentDate}
            min={
              new Date()
                .toISOString()
                .split("T")[0]
            }
            onChange={(e) => {

              const value =
                e.target.value;

              setAppointmentDate(value);

              setAppointmentTime("");

              setAvailableSlots([]);

              if (
  value &&
  artistId &&
  tattooId
) {
  loadAvailableSlots(
    artistId,
    tattooId,
    value
  );
}

            }}
            required
          />

        </div>


       {/* TIME */}

<div className="form-group">

  <label>
    {t("booking.time")}
  </label>

  {loadingSlots ? (

    <p>
      Loading available times...
    </p>

  ) : availableSlots.length > 0 ? (

    <div className="time-slots">

      {availableSlots.map((slot) => (

        <button
          type="button"
          key={slot}
          className={
            appointmentTime === slot
              ? "time-slot selected"
              : "time-slot"
          }
          onClick={() =>
            setAppointmentTime(slot)
          }
        >
          {(() => {
            const selectedTattoo = tattoos.find(
              (tattoo) =>
                String(tattoo.id) ===
                String(tattooId)
            );

          const duration = selectedTattoo?.durationMinutes;

if (!duration) {
  return "Duration not available";
}
            const [hours, minutes] = slot
              .split(":")
              .map(Number);

            const start = new Date();

            start.setHours(
              hours,
              minutes,
              0,
              0
            );

            const end = new Date(
              start.getTime() +
              duration * 60000
            );

            const formatTime = (date) =>
              date.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              });

            return `${formatTime(start)} - ${formatTime(end)}`;
          })()}
        </button>

      ))}

    </div>

  ) : (

    <p className="no-slots">
      {artistId && tattooId && appointmentDate
  ? "No available times for this tattoo and artist."
  : "Select a tattoo, artist and date first."}
    </p>

  )}

</div>


        {/* NOTES */}

        <div className="form-group full-width">

          <label>
            {t("booking.notes")}
          </label>

          <textarea
            value={notes}
            onChange={(e) =>
              setNotes(e.target.value)
            }
            placeholder="Describe your tattoo idea..."
            rows="5"
          />

        </div>


        {/* ERROR */}

        {error && (

          <div className="booking-error">
            {error}
          </div>

        )}


        {/* SUCCESS */}

        {message && (

          <div className="booking-success">
            {message}
          </div>

        )}


        {/* SUBMIT */}

        <button
          type="submit"
          className="booking-button"
          disabled={!appointmentTime}
        >
          {t("booking.submit")}
        </button>

      </form>

    </main>
  );
}

export default BookAppointment;