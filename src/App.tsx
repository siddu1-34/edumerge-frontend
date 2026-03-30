import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Layout
import Layout from "./components/layout/Layout";

// Pages
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import Institution from "./pages/master/Institution";
import Campus from "./pages/master/Campus";
import Department from "./pages/master/Department";
import Program from "./pages/master/Program";
import Quota from "./pages/master/Quota";

import Applicant from "./pages/Applicant";
import Allocation from "./pages/Allocation";
import Admission from "./pages/Admission";
import Users from "./pages/Users";


// 🔐 Check Login
function PrivateRoute({ children }: any) {
  const user = JSON.parse(sessionStorage.getItem("user") || "null");
  return user ? children : <Navigate to="/login" />;
}


// 🔐 Role-Based Route
function RoleRoute({ children, roles }: any) {
  const user = JSON.parse(sessionStorage.getItem("user") || "null");

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (!roles.includes(user.role)) {
    return <Navigate to="/dashboard" />;
  }

  return children;
}


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public */}
        <Route path="/login" element={<Login />} />

        {/* Protected Layout */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }
        >

          {/* Redirect */}
          <Route index element={<Navigate to="/dashboard" />} />

          {/* Dashboard - ALL */}
          <Route
            path="dashboard"
            element={
              <RoleRoute roles={["Admin", "AdmissionOfficer", "Management"]}>
                <Dashboard />
              </RoleRoute>
            }
          />

          {/* ================= ADMIN ================= */}

          <Route
            path="institution"
            element={
              <RoleRoute roles={["Admin"]}>
                <Institution />
              </RoleRoute>
            }
          />

          <Route
            path="campus"
            element={
              <RoleRoute roles={["Admin"]}>
                <Campus />
              </RoleRoute>
            }
          />

          <Route
            path="department"
            element={
              <RoleRoute roles={["Admin"]}>
                <Department />
              </RoleRoute>
            }
          />

          <Route
            path="program"
            element={
              <RoleRoute roles={["Admin"]}>
                <Program />
              </RoleRoute>
            }
          />

          <Route
            path="quota"
            element={
              <RoleRoute roles={["Admin"]}>
                <Quota />
              </RoleRoute>
            }
          />

          <Route
            path="users"
            element={
              <RoleRoute roles={["Admin"]}>
                <Users />
              </RoleRoute>
            }
          />

          {/* ================= ADMISSION OFFICER ================= */}

          <Route
            path="applicants"
            element={
              <RoleRoute roles={["Admin", "AdmissionOfficer"]}>
                <Applicant />
              </RoleRoute>
            }
          />

          <Route
            path="allocation"
            element={
              <RoleRoute roles={["Admin", "AdmissionOfficer"]}>
                <Allocation />
              </RoleRoute>
            }
          />

          <Route
            path="admissions"
            element={
              <RoleRoute roles={["Admin", "AdmissionOfficer", "Management"]}>
                <Admission />
              </RoleRoute>
            }
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;