import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function LocalUserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await fetch("/users.json");
        if (!response.ok) {
          throw new Error("Failed to load local users data.");
        }
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  return (
    <div className="page">
      <div className="card">
        <h2>Local Users</h2>
        <p>Data source: public/users.json</p>

        {loading && <p className="status">Loading local users...</p>}
        {error && <p className="status error">{error}</p>}

        {!loading && !error && (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <Link className="back-link" to="/">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default LocalUserList;
