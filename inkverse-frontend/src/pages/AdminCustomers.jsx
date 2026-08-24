import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AdminCustomers() {

  const navigate = useNavigate();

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

      loadCustomers();

    } catch (error) {

      console.error(
        "CUSTOMER TOKEN ERROR:",
        error
      );

      localStorage.removeItem("token");
      navigate("/login");
    }

  }, []);

  const loadCustomers = async () => {

    try {

      setLoading(true);
      setError("");

      const response =
        await api.get("/users/customers");

      console.log(
        "CUSTOMERS:",
        response.data
      );

      setCustomers(response.data);

    } catch (error) {

      console.error(
        "CUSTOMERS ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
        error.response?.data ||
        "Unable to load customers."
      );

    } finally {

      setLoading(false);

    }
  };

  if (loading) {

    return (
      <main className="admin-page">

        <div className="admin-loading">
          <h2>
            Loading Customers...
          </h2>
        </div>

      </main>
    );
  }

  return (
    <main className="admin-page">

      <div className="admin-header">

        <div>

          <h1>
            Customer Management
          </h1>

          <p>
            View all registered InkVerse customers.
          </p>

        </div>

        <button
          className="admin-refresh-button"
          onClick={loadCustomers}
        >
          Refresh
        </button>

      </div>


      {error && (
        <div className="booking-error">
          {error}
        </div>
      )}


      <div className="customer-count">

        <strong>
          {customers.length}
        </strong>

        <span>
          Registered Customers
        </span>

      </div>


      {customers.length === 0 ? (

        <div className="empty-state">

          <h2>
            No Customers Found
          </h2>

          <p>
            There are currently no registered customers.
          </p>

        </div>

      ) : (

        <div className="customers-table-container">

          <table className="customers-table">

            <thead>

              <tr>

                <th>
                  #
                </th>

                <th>
                  Name
                </th>

                <th>
                  Email
                </th>

               <th>
  Phone
</th>

<th>
  Role
</th>

              </tr>

            </thead>


            <tbody>

              {customers.map(
                (customer, index) => (

                  <tr key={customer.id || index}>

                    <td>
                      {index + 1}
                    </td>

                    <td>

                      {customer.firstName}{" "}
                      {customer.lastName}

                    </td>

                    <td>
                      {customer.email}
                    </td>

                    <td>
  {customer.phoneNumber}
</td>

<td>
  <span className="customer-role">
    {customer.role}
  </span>
</td>
                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      )}

    </main>
  );
}

export default AdminCustomers;