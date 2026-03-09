import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page">
      <div className="card">
        <h1>News Portal Dashboard</h1>
        <p>Select a section to view data from different sources.</p>

        <div className="link-grid">
          <Link className="nav-link" to="/local-users">
            Local Users
          </Link>
          <Link className="nav-link" to="/users-api">
            Users API
          </Link>
          <Link className="nav-link" to="/fake-posts">
            Fake API Posts
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
