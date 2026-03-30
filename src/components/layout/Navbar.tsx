import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleLogout = () => {
    // ❌ remove session
    sessionStorage.removeItem("user");

    // (optional) clear everything
    // sessionStorage.clear();

    // ✅ redirect to login
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm px-4 py-2 sticky-top">
      
      {/* Left */}
      <div className="d-flex align-items-center gap-2">
        <h5 className="mb-0 fw-bold text-primary">Admission CRM</h5>
      </div>

      {/* Search */}
      <div className="mx-auto" style={{ width: "40%", maxWidth: "500px" }}>
        <div className="input-group">
          <span className="input-group-text bg-light border-end-0">🔍</span>
          <input
            type="text"
            className="form-control border-start-0"
            placeholder="Search students, programs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Right */}
      <div className="d-flex align-items-center gap-3">
        
        <span className="badge bg-success-subtle text-success fw-semibold px-3 py-2">
          ● Online
        </span>

        <button className="btn btn-light position-relative">
          🔔
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            3
          </span>
        </button>

        {/* Dropdown */}
        <div>
          <button
            className="btn d-flex align-items-center gap-2 border rounded px-2 py-1"
            data-bs-toggle="dropdown"
          >
            <img
              src="https://i.pravatar.cc/30"
              alt="user"
              className="rounded-circle"
              width="30"
              height="30"
            />
            <span className="fw-semibold">Admin</span>
          </button>

          <ul className="dropdown-menu dropdown-menu-end shadow">
            <li>
              <button className="dropdown-item">👤 Profile</button>
            </li>
            <li>
              <button className="dropdown-item">⚙️ Settings</button>
            </li>

            <li><hr className="dropdown-divider" /></li>

            <li>
              {/* ✅ FIXED LOGOUT */}
              <button
                className="dropdown-item text-danger"
                onClick={handleLogout}
              >
                🚪 Logout
              </button>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
}