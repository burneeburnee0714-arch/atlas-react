import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout() {
  return (
    <div className="app">
      <Sidebar />
      <main>
        <Topbar />
        <Outlet />
      </main>
    </div>
  );
}
