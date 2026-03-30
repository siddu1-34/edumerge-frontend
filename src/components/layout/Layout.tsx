import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1 d-flex flex-column">
        <Navbar />

        <div className="p-4 bg-light flex-grow-1">
          <Outlet />
        </div>
      </div>

    </div>
  );
}