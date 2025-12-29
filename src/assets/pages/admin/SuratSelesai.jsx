import { useEffect, useState } from "react";
import { API } from "../../../_api";
import { CheckCircle, Download, Eye, Calendar, Mail, User } from "lucide-react";

function SuratSelesai() {
  const [loading, setLoading] = useState(true);
  const [surat, setSurat] = useState([]);
  const [filter, setFilter] = useState("all"); // all, ia, moa, loa


  useEffect(() => {
    fetchSurat();
  }, []);

  const fetchSurat = async () => {
    try {
      // Endpoint untuk surat yang sudah approved
      const res = await API.get("/admin/surat-selesai");
      setSurat(res.data.data);
    } catch (err) {
      console.error(err);
      alert("Gagal memuat data surat selesai");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (item) => {
    try {
      // Download file yang sudah ditandatangani
      const url = item.signed_file_url || item.file_url;
      
      if (!url) {
        alert("File tidak tersedia untuk diunduh");
        return;
      }

      // Buka di tab baru atau trigger download
      window.open(url, '_blank');
      
    } catch (err) {
      console.error(err);
      alert("Gagal mengunduh dokumen");
    }
  };


  const filteredSurat = filter === "all" 
    ? surat 
    : surat.filter(item => item.jenis_surat.toLowerCase() === filter);

  const renderStatus = (status) => {
    return (
      <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-700 font-medium">
        ✓ {status}
      </span>
    );
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-2">Surat Selesai</h1>
          <p className="text-gray-600 text-sm">
            Daftar surat yang telah disetujui dan ditandatangani
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">Total: {filteredSurat.length} surat</span>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-xl shadow p-4">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Filter:</span>
          <div className="flex gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${
                filter === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Semua ({surat.length})
            </button>
            <button
              onClick={() => setFilter("ia")}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${
                filter === "ia"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              IA ({surat.filter(s => s.jenis_surat === "IA").length})
            </button>
            <button
              onClick={() => setFilter("moa")}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${
                filter === "moa"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              MOA ({surat.filter(s => s.jenis_surat === "MOA").length})
            </button>
            <button
              onClick={() => setFilter("loa")}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${
                filter === "loa"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              LOA ({surat.filter(s => s.jenis_surat === "LOA").length})
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      {filteredSurat.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-12 text-center">
          <CheckCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg font-medium">Belum ada surat selesai</p>
          <p className="text-gray-400 text-sm mt-2">
            Surat yang telah disetujui akan muncul di sini
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Tanggal
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Nama
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">
                    Jenis Surat
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">
                    Disetujui
                  </th>
                  <th className="px-4 py-3 text-center font-semibold text-gray-700">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredSurat.map((item) => (
                  <tr 
                    key={`${item.jenis_surat}-${item.id}`} 
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-3 text-gray-700">
                      {item.tanggal || item.created_at}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {item.email}
                    </td>
                    <td className="px-4 py-3 text-gray-700 font-medium">
                      {item.nama}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                        {item.jenis_surat}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {renderStatus(item.status)}
                    </td>
                    <td className="px-4 py-3 text-gray-600 text-xs">
                      {item.approved_at 
                        ? new Date(item.approved_at).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })
                        : '-'
                      }
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-center gap-2">
                        
                        <button
                          onClick={() => handleDownload(item)}
                          className="flex items-center gap-1 px-3 py-1.5 text-xs bg-green-600 text-white rounded hover:bg-green-700 transition"
                          title="Download dokumen"
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Stats */}
      {filteredSurat.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm mb-1">Total IA</p>
                <p className="text-3xl font-bold">
                  {surat.filter(s => s.jenis_surat === "IA").length}
                </p>
              </div>
              <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                <CheckCircle className="w-8 h-8" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm mb-1">Total MOA</p>
                <p className="text-3xl font-bold">
                  {surat.filter(s => s.jenis_surat === "MOA").length}
                </p>
              </div>
              <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                <CheckCircle className="w-8 h-8" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm mb-1">Total LOA</p>
                <p className="text-3xl font-bold">
                  {surat.filter(s => s.jenis_surat === "LOA").length}
                </p>
              </div>
              <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                <CheckCircle className="w-8 h-8" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SuratSelesai;