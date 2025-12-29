import { Outlet } from "react-router-dom";
import { useState } from "react";
import {
  Mail,
  Menu,
  X,
  Users,
  BarChart,
  ChevronDown,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;
  const [suratOpen, setSuratOpen] = useState(false);

  const handleLogout = () => {
    // Hapus token dan user
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    localStorage.removeItem("role");

    // Redirect ke login
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-gray-50">
      
      {/* SIDEBAR */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } bg-gradient-to-b from-gray-800 to-gray-900 transition-all duration-300 overflow-hidden`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-700 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <Mail className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold">NUFICI</h1>
            <p className="text-xs text-gray-400">Admin Panel</p>
          </div>
        </div>

        {/* MENU */}
        <nav className="p-4 space-y-1">

            {/* DASHBOARD */}
            <button
                onClick={() => navigate("/admin")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition
                ${isActive("/admin")
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-gray-700"}
                `}
            >
                <BarChart className="w-5 h-5" />
                Dashboard
            </button>

            {/* DATA PESERTA */}
            <button
                onClick={() => navigate("/admin/peserta")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition
                ${isActive("/admin/peserta")
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-gray-700"}
                `}
            >
                <Users className="w-5 h-5" />
                Data Peserta
            </button>

            {/* SURAT DROPDOWN */}
            <div className="mt-1">

            <button
                onClick={() => setSuratOpen(!suratOpen)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-gray-300 hover:bg-blue-600 transition"
            >
                <span className="flex items-center gap-3">
                <Mail className="w-5 h-5" />
                Surat
                </span>
                <ChevronDown
                className={`w-4 h-4 transition-transform ${
                    suratOpen ? "rotate-180" : ""
                }`}
                />
            </button>

            {suratOpen && (
                <div className="ml-8 mt-2 space-y-1">

                {/* SURAT MASUK */}
                <button
                    onClick={() => navigate("/admin/surat-masuk")}
                    className={`w-full text-left px-4 py-2 rounded-lg text-sm transition
                    ${isActive("/admin/surat-masuk")
                        ? "bg-blue-500/20 text-blue-400"
                        : "text-gray-300 hover:bg-gray-700/50"}
                    `}
                >
                    Surat Masuk
                </button>

                

                {/* SURAT SELESAI */}
                <button
                    onClick={() => navigate("/admin/surat-selesai")}
                    className={`w-full text-left px-4 py-2 rounded-lg text-sm transition
                    ${isActive("/admin/surat-selesai")
                        ? "bg-blue-500/20 text-blue-400"
                        : "text-gray-300 hover:bg-gray-700/50"}
                    `}
                >
                    Surat Selesai
                </button>

                </div>
            )}
            </div>


            </nav>

      </aside>

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* HEADER */}
        <header className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded hover:bg-gray-100"
            >
              {sidebarOpen ? <X /> : <Menu />}
            </button>
            <h2 className="text-xl font-bold text-gray-800">
              Admin Dashboard
            </h2>
          </div>

            <button
              onClick={handleLogout}
              className="px-6 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600"
            >
              Logout
            </button>
        </header>

        {/* CONTENT */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>

        {/* FOOTER */}
        <footer className="bg-white border-t py-3 text-center text-sm text-gray-500">
          © 2025 NUFICI. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

export default AdminLayout;
