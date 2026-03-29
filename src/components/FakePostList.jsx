import { useEffect, useState } from "react";
import axios from "axios";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("all");

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get("https://dummyjson.com/posts");
      setPosts(res.data.posts);
      setFilteredPosts(res.data.posts);
      setLoading(false);
    } catch (err) {
      setError("Failed to load posts");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleFilterChange = (e) => {
    const value = e.target.value;
    setSelectedUserId(value);

    if (value === "all") {
      setFilteredPosts(posts);
    } else {
      const filtered = posts.filter((post) => post.userId === Number(value));
      setFilteredPosts(filtered);
    }
  };

  const uniqueUserIds = [...new Set(posts.map((post) => post.userId))];

  return (
    <div className="container">
      <h2>Fake API Posts</h2>

      <div className="toolbar">
        <button onClick={fetchPosts}>Refresh</button>

        <select value={selectedUserId} onChange={handleFilterChange}>
          <option value="all">All Users</option>
          {uniqueUserIds.map((id) => (
            <option key={id} value={id}>
              User {id}
            </option>
          ))}
        </select>
      </div>

      {loading && <p>Loading posts...</p>}
      {error && <p className="error">Error: {error}</p>}

      <div className="card-grid">
        {filteredPosts.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
            <p><strong>User ID:</strong> {p.userId}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FakePostList;