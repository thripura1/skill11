import { useEffect, useState } from "react";

function LocalUserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/users.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load local users");
        }
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <h2>Local Users</h2>

      {loading && <p>Loading local users...</p>}
      {error && <p className="error">Error: {error}</p>}

      <div className="card-grid">
        {users.map((u) => (
          <div className="card" key={u.id}>
            <h3>{u.name}</h3>
            <p><strong>Email:</strong> {u.email}</p>
            <p><strong>Phone:</strong> {u.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LocalUserList;