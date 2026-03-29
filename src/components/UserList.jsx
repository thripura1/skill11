import { useEffect, useState } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load API users");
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
      <h2>Users API</h2>

      {loading && <p>Loading API users...</p>}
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

export default UserList;