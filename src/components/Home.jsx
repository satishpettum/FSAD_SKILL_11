import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <h1>React API Integration Dashboard</h1>

      <div className="menu">
        <Link to="/local-users">
          <button>Local Users</button>
        </Link>

        <Link to="/users-api">
          <button>Users API</button>
        </Link>

        <Link to="/fake-posts">
          <button>Fake Posts</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;