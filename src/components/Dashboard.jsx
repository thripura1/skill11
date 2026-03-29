import { useState } from "react";
import LocalUserList from "./LocalUserList";
import UserList from "./UserList";
import FakePostList from "./FakePostList";

function Dashboard() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    if (page === "local") return <LocalUserList />;
    if (page === "users") return <UserList />;
    if (page === "posts") return <FakePostList />;

    return (
      <div className="container">
        <h1>React API Integration Dashboard</h1>
        <p>Select any section below:</p>
      </div>
    );
  };

  return (
    <div>
      <nav className="navbar">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("local")}>Local Users</button>
        <button onClick={() => setPage("users")}>Users API</button>
        <button onClick={() => setPage("posts")}>Fake API Posts</button>
      </nav>

      {renderPage()}
    </div>
  );
}

export default Dashboard;