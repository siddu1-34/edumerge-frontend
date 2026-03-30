import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  // 🔐 Get logged-in user
  const user = JSON.parse(sessionStorage.getItem("user") || "{}");
  const role = user?.role;

  // 📋 Menu with roles
  const menu = [
    { name: "Dashboard", path: "/dashboard", roles: ["Admin", "AdmissionOfficer", "Management"] },

    { section: "Master", roles: ["Admin"] },
    { name: "Institution", path: "/institution", roles: ["Admin"] },
    { name: "Campus", path: "/campus", roles: ["Admin"] },
    { name: "Department", path: "/department", roles: ["Admin"] },
    { name: "Program", path: "/program", roles: ["Admin"] },
    { name: "Quota", path: "/quota", roles: ["Admin"] },

    { section: "Operations", roles: ["Admin", "AdmissionOfficer"] },
    { name: "Applicants", path: "/applicants", roles: ["Admin", "AdmissionOfficer"] },
    { name: "Allocation", path: "/allocation", roles: ["Admin", "AdmissionOfficer"] },
    { name: "Admissions", path: "/admissions", roles: ["Admin", "AdmissionOfficer", "Management"] },

    { section: "Admin", roles: ["Admin"] },
    { name: "Users", path: "/users", roles: ["Admin"] },
  ];

  // 🔥 Filter menu based on role
  const filteredMenu = menu.filter(
    (item: any) => !item.roles || item.roles.includes(role)
  );

  return (
    <div
      className="bg-dark text-white vh-100 d-flex flex-column"
      style={{ width: collapsed ? 70 : 230, transition: "0.3s" }}
    >
      {/* Logo */}
      <div className="p-3 border-bottom d-flex justify-content-between align-items-center">
        {!collapsed && <h5 className="mb-0">Edumerge</h5>}
        <button
          className="btn btn-sm btn-light"
          onClick={() => setCollapsed(!collapsed)}
        >
          ☰
        </button>
      </div>

      {/* Menu */}
      <div className="flex-grow-1 overflow-auto p-2">

        {filteredMenu.map((item: any, i) => {

          // 🔹 Section Title
          if (item.section) {
            return !collapsed ? (
              <p key={i} className="text-secondary mt-3 mb-1">
                {item.section}
              </p>
            ) : null;
          }

          // 🔹 Active Route Check
          const active = location.pathname === item.path;

          return (
            <Link
              key={i}
              to={item.path}
              className={`d-block p-2 rounded text-decoration-none ${
                active ? "bg-primary text-white" : "text-white"
              }`}
            >
              {collapsed ? item.name[0] : item.name}
            </Link>
          );
        })}

      </div>
    </div>
  );
}