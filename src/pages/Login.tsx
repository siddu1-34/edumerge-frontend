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

  const handleLogin = async () => {
    if (!form.email || !form.password) {
      alert("Enter email & password");
      return;
    }

    setLoading(true);

    try {
      const res = await API.post("/users/login", form);

      // ✅ check success
      if (res.data.success) {
        // store user
        sessionStorage.setItem("user", JSON.stringify(res.data.user));

        // 👉 redirect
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
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow" style={{ width: 350 }}>
        <h3 className="text-center mb-3">Login</h3>

        <input
          type="email"
          placeholder="Email"
          className="form-control mb-2"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="form-control mb-3"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button
          className="btn btn-primary w-100"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </div>
    </div>
  );
}