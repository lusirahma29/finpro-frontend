import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Hapus semua data auth
    localStorage.removeItem("accessToken");
    localStorage.removeItem("role");
    localStorage.removeItem("user");

    // Redirect ke login
    navigate("/login");
  };

  return (
    <header className="bg-gray-800 shadow">
      <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">NUFICI</h1>
          <p className="text-sm text-gray-200">Layanan Surat-menyurat</p>
        </div>

        <button
          onClick={handleLogout}
          className="px-6 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;
