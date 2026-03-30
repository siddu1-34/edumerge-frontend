import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  const handleLogin = async () => {
    if (!form.email || !form.password) {
      alert("Enter email & password");
      return;
    }

    setLoading(true);

    try {
      const res = await API.post("/users/login", form);

      if (res.data.success) {
        sessionStorage.setItem("user", JSON.stringify(res.data.user));
        navigate("/dashboard");
      } else {
        alert(res.data.message);
      }
    } catch (err: any) {
      alert(err?.response?.data?.message || "Login failed");
    }

    setLoading(false);
  };

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">

        {/* LEFT SIDE (Brand Panel) */}
        <div className="col-md-6 d-none d-md-flex bg-dark text-white flex-column justify-content-center align-items-center">
          <h1 className="fw-bold">Your App</h1>
          <p className="text-white-50 text-center px-5">
            Manage your system efficiently with a clean and powerful dashboard.
          </p>
        </div>

        {/* RIGHT SIDE (Login Form) */}
        <div className="col-md-6 d-flex align-items-center justify-content-center bg-white">
          <div style={{ width: "100%", maxWidth: "350px" }}>

            <h3 className="fw-bold mb-2">Sign In</h3>
            <p className="text-muted mb-4">
              Enter your credentials to continue
            </p>

            {/* Email */}
            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control border-dark"
                id="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />
              <label htmlFor="email">Email</label>
            </div>

            {/* Password with toggle */}
            <div className="form-floating mb-2">
              <input
                type={show ? "text" : "password"}
                className="form-control border-dark"
                id="password"
                placeholder="Password"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />
              <label htmlFor="password">Password</label>
            </div>

            <div className="text-end mb-3">
              <small
                className="text-muted"
                style={{ cursor: "pointer" }}
                onClick={() => setShow(!show)}
              >
                {show ? "Hide Password" : "Show Password"}
              </small>
            </div>

            {/* Login Button */}
            <button
              className="btn w-100 py-2 mb-3"
              style={{ backgroundColor: "black", color: "white" }}
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

            {/* Footer */}
  

          </div>
        </div>

      </div>
    </div>
  );
}