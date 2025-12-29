import { useEffect, useState } from "react";
import { API } from "../../../_api";
import { CheckCircle, XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

function PermintaanSurat() {
  const [loading, setLoading] = useState(true);
  const [surat, setSurat] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSurat();

    // Optional: Auto refresh setiap 30 detik
  const interval = setInterval(() => {
    fetchSurat();
  }, 30000);
  
  return () => clearInterval(interval);
  }, []);

  const fetchSurat = async () => {
    try {
      const res = await API.get("/admin/surat-masuk");
      setSurat(res.data.data);
    } catch (err) {
      console.error(err);
      alert("Gagal memuat data permintaan surat");
    } finally {
      setLoading(false);
    }
  };

  const handleKonfirmasi = (item) => {
    if (item.jenis_surat === "IA") {
      navigate(`/admin/surat/ia/${item.id}/ttd`);
    }

    if (item.jenis_surat === "MOA") {
      navigate(`/admin/surat/moa/${item.id}/ttd`);
    }

    if (item.jenis_surat === "LOA") {
      navigate(`/admin/surat/loa/${item.id}/generate`);
    }
  };

  const handleTolak = async (item) => {
  const alasan = window.prompt(
    `Apakah Anda yakin ingin menolak surat ini?\n\nJenis: ${item.jenis_surat}\nNama: ${item.nama}\nEmail: ${item.email}\n\nMasukkan alasan penolakan (opsional):`
  );
  
  if (alasan === null) {
    return;
  }

  try {
    const endpoint = `/admin/surat/${item.jenis_surat.toLowerCase()}/${item.id}/reject`;
    
    const response = await API.post(endpoint, {
      alasan: alasan || null
    });

    console.log('Reject berhasil:', response.data);

    alert(`Surat berhasil ditolak!\n\nJenis: ${item.jenis_surat}\nNama: ${item.nama}`);
    
    window.location.reload();
    
  } catch (err) {
    console.error('Error rejecting surat:', err);
    console.error('Error detail:', err.response?.data);
    
    const errorMessage = err.response?.data?.message || "Gagal menolak surat. Silakan coba lagi.";
    alert(errorMessage);
  }
};

  const renderStatus = (status) => {
    const map = {
      pending: "bg-yellow-100 text-yellow-700",
      approved: "bg-green-100 text-green-700",
      rejected: "bg-red-100 text-red-700",
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs ${map[status]}`}>
        {status}
      </span>
    );
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Permintaan Surat Masuk</h1>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left">Tanggal</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Nama</th>
              <th className="px-4 py-3 text-left">Jenis Surat</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {surat.map((item) => (
              <tr key={`${item.jenis_surat}-${item.id}`} className="border-t">
                <td className="px-4 py-3">{item.tanggal}</td>
                <td className="px-4 py-3">{item.email}</td>
                <td className="px-4 py-3">{item.nama}</td>
                <td className="px-4 py-3 font-medium">
                  {item.jenis_surat}
                </td>
                <td className="px-4 py-3">{renderStatus(item.status)}</td>
                <td className="px-4 py-3 text-center">
                  {item.status === "pending" ? (
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => handleKonfirmasi(item)}
                        className="flex items-center gap-1 px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Konfirmasi
                      </button>
                      <button
                        onClick={() => handleTolak(item)}
                        className="flex items-center gap-1 px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
                      >
                        <XCircle className="w-4 h-4" />
                        Tolak
                      </button>
                    </div>
                  ) : (
                    <span className="text-gray-400 text-xs">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PermintaanSurat;
