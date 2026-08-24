import { useEffect, useState } from "react";
import api from "../services/api";

function AdminArtists() {

  const [artists, setArtists] = useState([]);

  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [experience, setExperience] = useState("");
  const [bio, setBio] = useState("");
  const [available, setAvailable] = useState(true);
  const [file, setFile] = useState(null);

  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadArtists();
  }, []);

  const loadArtists = async () => {

    try {

      const response = await api.get("/artists");

      setArtists(response.data);

    } catch (err) {

      console.error(
        "LOAD ARTISTS ERROR:",
        err
      );

      setError(
        "Unable to load artists."
      );
    }
  };


  // ==========================================
  // ADD / UPDATE ARTIST
  // ==========================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setMessage("");
    setError("");

    try {

      setLoading(true);

      const formData = new FormData();

      formData.append(
        "name",
        name
      );

      formData.append(
        "specialization",
        specialization
      );

      formData.append(
        "experience",
        experience
      );

      formData.append(
        "bio",
        bio
      );

      formData.append(
        "available",
        available
      );


      // Image is required only when adding
      if (!editingId && !file) {

        setError(
          "Please select an artist image."
        );

        setLoading(false);

        return;
      }


      // Add new image only if selected
      if (file) {

        formData.append(
          "file",
          file
        );
      }


      let response;

      // ======================================
      // UPDATE
      // ======================================

      if (editingId) {

        response = await api.put(
          `/artists/${editingId}`,
          formData
        );

        setMessage(
          "Artist updated successfully."
        );

      }

      // ======================================
      // CREATE
      // ======================================

      else {

        response = await api.post(
          "/artists",
          formData
        );

        setMessage(
          "Artist added successfully."
        );
      }


      console.log(
        "ARTIST RESPONSE:",
        response.data
      );


      resetForm();

      await loadArtists();

    } catch (err) {

      console.error(
        "ARTIST SAVE ERROR:",
        err
      );

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to save artist."
      );

    } finally {

      setLoading(false);

    }
  };


  // ==========================================
  // EDIT ARTIST
  // ==========================================

  const editArtist = (artist) => {

    setEditingId(
      artist.id
    );

    setName(
      artist.name || ""
    );

    setSpecialization(
      artist.specialization || ""
    );

    setExperience(
      artist.experience || ""
    );

    setBio(
      artist.bio || ""
    );

    setAvailable(
      artist.available ?? true
    );

    setFile(null);

    setMessage("");
    setError("");


    // Scroll to form
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };


  // ==========================================
  // CANCEL EDIT
  // ==========================================

  const cancelEdit = () => {

    resetForm();

    setMessage("");
    setError("");
  };


  // ==========================================
  // RESET FORM
  // ==========================================

  const resetForm = () => {

    setEditingId(null);

    setName("");
    setSpecialization("");
    setExperience("");
    setBio("");
    setAvailable(true);
    setFile(null);

    const fileInput =
      document.getElementById(
        "artist-file"
      );

    if (fileInput) {
      fileInput.value = "";
    }
  };


  // ==========================================
  // DELETE ARTIST
  // ==========================================

  const deleteArtist = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this artist?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      setError("");
      setMessage("");

      await api.delete(
        `/artists/${id}`
      );

      setMessage(
        "Artist deleted successfully."
      );

      await loadArtists();

    } catch (err) {

      console.error(
        "DELETE ARTIST ERROR:",
        err
      );

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to delete artist."
      );
    }
  };


  return (
    <main className="admin-artists-page">


      {/* ======================================
          HEADER
      ====================================== */}

      <div className="admin-page-header">

        <h1>
          Manage Artists
        </h1>

        <p>
          Add and manage InkVerse tattoo artists.
        </p>

      </div>


      {/* ======================================
          ADD / EDIT ARTIST
      ====================================== */}

      <section className="admin-form-card">

        <h2>
          {editingId
            ? "Edit Artist"
            : "Add New Artist"}
        </h2>


        <form onSubmit={handleSubmit}>


          {/* NAME */}

          <div className="form-group">

            <label>
              Artist Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              placeholder="John Doe"
              required
            />

          </div>


          {/* SPECIALIZATION */}

          <div className="form-group">

            <label>
              Specialization
            </label>

            <input
              type="text"
              value={specialization}
              onChange={(e) =>
                setSpecialization(
                  e.target.value
                )
              }
              placeholder="Realism"
              required
            />

          </div>


          {/* EXPERIENCE */}

          <div className="form-group">

            <label>
              Experience
            </label>

            <input
              type="number"
              min="0"
              value={experience}
              onChange={(e) =>
                setExperience(
                  e.target.value
                )
              }
              placeholder="5"
              required
            />

          </div>


          {/* BIO */}

          <div className="form-group">

            <label>
              Bio
            </label>

            <textarea
              value={bio}
              onChange={(e) =>
                setBio(e.target.value)
              }
              placeholder="Tell customers about this artist..."
              rows="5"
              required
            />

          </div>


          {/* AVAILABILITY */}

          <div className="form-group">

            <label>
              Artist Status
            </label>

            <select
              value={available}
              onChange={(e) =>
                setAvailable(
                  e.target.value === "true"
                )
              }
            >

              <option value="true">
                Available
              </option>

              <option value="false">
                Unavailable
              </option>

            </select>

          </div>


          {/* IMAGE */}

          <div className="form-group">

            <label>
              {editingId
                ? "New Artist Image (Optional)"
                : "Artist Image"}
            </label>

            <input
              id="artist-file"
              type="file"
              accept="image/*"
              onChange={(e) =>
                setFile(
                  e.target.files[0]
                )
              }
              required={!editingId}
            />

            {editingId && (
              <small>
                Leave empty to keep the existing image.
              </small>
            )}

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


          {/* BUTTONS */}

          <div
            style={{
              display: "flex",
              gap: "10px"
            }}
          >

            <button
              type="submit"
              disabled={loading}
            >

              {loading
                ? editingId
                  ? "Updating Artist..."
                  : "Adding Artist..."
                : editingId
                  ? "Save Changes"
                  : "Add Artist"}

            </button>


            {editingId && (

              <button
                type="button"
                onClick={cancelEdit}
                disabled={loading}
              >
                Cancel
              </button>

            )}

          </div>

        </form>

      </section>


      {/* ======================================
          EXISTING ARTISTS
      ====================================== */}

      <section className="admin-list-section">

        <h2>
          Existing Artists
        </h2>


        <div className="admin-artist-grid">

          {artists.map((artist) => (

            <div
              className="admin-artist-card"
              key={artist.id}
            >


              {/* IMAGE */}

              {artist.imageUrl && (

                <img
                  src={artist.imageUrl}
                  alt={artist.name}
                />

              )}


              <div className="admin-artist-info">


                <h3>
                  {artist.name}
                </h3>


                <p>
                  Specialization:{" "}
                  {artist.specialization}
                </p>


                <p>
                  Experience:{" "}
                  {artist.experience} years
                </p>


                <p>
                  {artist.bio}
                </p>


                <p>
                  Status:{" "}
                  {artist.available
                    ? "Available"
                    : "Unavailable"}
                </p>


                {/* BUTTONS */}

                <div
                  style={{
                    display: "flex",
                    gap: "10px"
                  }}
                >

                  <button
                    type="button"
                    onClick={() =>
                      editArtist(artist)
                    }
                  >
                    Edit
                  </button>


                  <button
                    type="button"
                    onClick={() =>
                      deleteArtist(
                        artist.id
                      )
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>
  );
}

export default AdminArtists;