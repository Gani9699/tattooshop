import { useEffect, useState } from "react";
import api from "../services/api";

function AdminTattoos() {

  const [tattoos, setTattoos] = useState([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [durationMinutes, setDurationMinutes] = useState("");
  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadTattoos();
  }, []);

  const loadTattoos = async () => {
    try {
      const response = await api.get("/tattoos");
      setTattoos(response.data);
    } catch (err) {
      console.error("LOAD TATTOOS ERROR:", err);
      setError("Unable to load tattoos.");
    }
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setMessage("");
    setError("");

    if (!file) {
      setError("Please select a tattoo image.");
      return;
    }

    if (!durationMinutes || Number(durationMinutes) <= 0) {
      setError("Please enter a valid tattoo duration.");
      return;
    }

    try {

      setLoading(true);

      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("price", price);
      formData.append(
        "durationMinutes",
        durationMinutes
      );
      formData.append("file", file);

      const response = await api.post(
        "/tattoos",
        formData
      );

      console.log(
        "TATTOO CREATED:",
        response.data
      );

      setMessage("Tattoo added successfully.");

      // Reset form
      setName("");
      setDescription("");
      setCategory("");
      setPrice("");
      setDurationMinutes("");
      setFile(null);

      document.getElementById("tattoo-file").value = "";

      loadTattoos();

    } catch (err) {

      console.error(
        "CREATE TATTOO ERROR:",
        err
      );

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to create tattoo."
      );

    } finally {

      setLoading(false);

    }
  };

  const deleteTattoo = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this tattoo?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      await api.delete(`/tattoos/${id}`);

      setMessage(
        "Tattoo deleted successfully."
      );

      loadTattoos();

    } catch (err) {

      console.error(
        "DELETE TATTOO ERROR:",
        err
      );

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to delete tattoo."
      );
    }
  };

  return (
    <main className="admin-tattoos-page">
      

      <div className="admin-page-header">

        <h1>Manage Tattoos</h1>

        <p>
          Add and manage tattoos available
          for customers.
        </p>

      </div>


      {/* ADD TATTOO */}

      <section className="admin-form-card">

        <h2>Add New Tattoo</h2>

        <form onSubmit={handleSubmit}>

          <div className="form-group">

            <label>
              Tattoo Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              placeholder="Dragon Tattoo"
              required
            />

          </div>


          <div className="form-group">

            <label>
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              placeholder="Describe the tattoo..."
              rows="4"
              required
            />

          </div>


          <div className="form-group">

            <label>
              Category
            </label>

            <input
              type="text"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
              placeholder="Traditional"
              required
            />

          </div>


          <div className="form-group">

            <label>
              Price
            </label>

            <input
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(e) =>
                setPrice(e.target.value)
              }
              placeholder="5000"
              required
            />

          </div>


          {/* DURATION */}

          <div className="form-group">

            <label>
              Tattoo Duration (minutes)
            </label>

            <input
              type="number"
              min="1"
              value={durationMinutes}
              onChange={(e) =>
                setDurationMinutes(
                  e.target.value
                )
              }
              placeholder="120"
              required
            />

            <small>
              Example: 30 = 30 minutes,
              90 = 1 hour 30 minutes,
              120 = 2 hours.
            </small>

          </div>


          {/* IMAGE */}

          <div className="form-group">

            <label>
              Tattoo Image
            </label>

            <input
              id="tattoo-file"
              type="file"
              accept="image/*"
              onChange={(e) =>
                setFile(e.target.files[0])
              }
              required
            />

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


          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Adding Tattoo..."
              : "Add Tattoo"}
          </button>

        </form>

      </section>


      {/* EXISTING TATTOOS */}

      <section className="admin-list-section">

        <h2>
          Existing Tattoos
        </h2>

        <div className="admin-tattoo-grid">

          {tattoos.map((tattoo) => (

            <div
              className="admin-tattoo-card"
              key={tattoo.id}
            >

              {tattoo.imageUrl && (
                <img
                  src={tattoo.imageUrl}
                  alt={tattoo.name}
                />
              )}

              <div className="admin-tattoo-info">

                <h3>
                  {tattoo.name}
                </h3>

                <p>
                  {tattoo.description}
                </p>

                <p>
                  Category: {tattoo.category}
                </p>

                <p>
                  Price: ₹{tattoo.price}
                </p>

                <p>
                  Duration:{" "}
                  {tattoo.durationMinutes} minutes
                </p>

                <button
                  type="button"
                  onClick={() =>
                    deleteTattoo(tattoo.id)
                  }
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>
  );
}

export default AdminTattoos;