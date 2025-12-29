import { useState, useEffect } from "react";
import { Eye, Trash2, Pencil, Plus, Copy } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { API } from "../../../../_api";

function DataPeserta() {
  const [peserta, setPeserta] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPeserta();
  }, []);

  const fetchPeserta = async () => {
    try {
      console.log("Fetching peserta...");
      const response = await API.get("/admin/peserta");
      console.log("Response:", response);
      setPeserta(response.data.data);
    } catch (err) {
      console.error("Error fetching peserta:", err);
      console.error("Error response:", err.response);
      console.error("Error message:", err.message);
      alert(`Gagal memuat data peserta: ${err.response?.status || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyPassword = (password) => {
    navigator.clipboard.writeText(password);
    alert("Password hash berhasil dicopy!");
  };

  const handleDelete = async (id) => {
    if (window.confirm("Apakah kamu yakin ingin menghapus data peserta ini?")) {
      try {
        await API.delete(`/admin/peserta/${id}`);
        alert("Data peserta berhasil dihapus");
        fetchPeserta();
      } catch (err) {
        console.error("Error deleting peserta:", err);
        alert("Gagal menghapus peserta");
      }
    }
  };

  if (loading) return <div className="max-w-7xl mx-auto px-6 py-12"><div>Loading...</div></div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Judul */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Data Peserta</h1>
        <button
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition"
          onClick={() => navigate("/admin/tambah-peserta")}
        >
          <Plus className="w-4 h-4" />
          Tambah Peserta
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase">
            <tr>
              <th className="px-6 py-4">Nama</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Password</th>
              <th className="px-6 py-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {peserta.map((item) => (
              <tr key={item.id} className="border-t hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium text-gray-800">{item.name}</td>
                <td className="px-6 py-4">{item.email}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded max-w-xs truncate block">
                      {item.password}
                    </code>
                    <button
                      onClick={() => handleCopyPassword(item.password)}
                      className="p-1 text-gray-500 hover:text-gray-700"
                      title="Copy password hash"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
                    <button 
                      onClick={() => navigate(`/admin/detail-peserta/${item.id}`)} 
                      className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100" 
                      title="Detail"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => navigate(`/admin/edit-peserta/${item.id}`)} 
                      className="p-2 bg-yellow-50 text-yellow-600 rounded-lg hover:bg-yellow-100" 
                      title="Edit"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(item.id)} 
                      className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100" 
                      title="Hapus"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DataPeserta;