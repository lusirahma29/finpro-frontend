import { useState, useEffect } from "react";
import { FileText, Clock, CheckCircle, XCircle, Download, Loader } from "lucide-react";
import { getMyMoa, downloadMoa } from "../../../_services/moa";
import { getMyLoa } from "../../../_services/loa";
import { downloadIa, getMyIa } from "../../../_services/ia";

function StatusSurat() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    setLoading(true);
    setError(null);

    try {
      const [moaResponse, loaResponse, iaResponse] = await Promise.all([
        getMyMoa(),
        getMyLoa(),
        getMyIa()
      ]);

      // Format data MoA
      const moaData = moaResponse.data.data.map(item => ({
        id: item.id,
        type: 'moa',
        jenis: 'DOKUMEN MoA',
        tanggal: new Date(item.created_at).toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        }),
        status: item.status,
        keterangan: item.keterangan,
        original_filename: item.original_filename,
        admin_notes: item.admin_notes,
        signed_at: item.signed_at,
        created_at: item.created_at
      }));

      // Format data LoA
      const loaData = loaResponse.data.data.map(item => ({
        id: item.id,
        type: 'loa',
        jenis: 'DOKUMEN LoA',
        tanggal: new Date(item.created_at).toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        }),
        status: item.status,
        nama: item.nama,
        nim: item.nim,
        aktivitas: item.aktivitas,
        created_at: item.created_at
      }));

      // Format data IA (baru)
      const iaData = iaResponse.data.data.map(item => ({
        id: item.id,
        type: 'ia',
        jenis: 'DOKUMEN IA',
        tanggal: new Date(item.created_at).toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        }),
        status: item.status,  // Object {id, label, code}
        keterangan: item.keterangan,
        original_filename: item.original_filename,
        admin_notes: item.admin_notes,
        signed_at: item.signed_at,
        created_at: item.created_at
      }));

      // Gabungkan dan sort by created_at descending
      const allDocuments = [...moaData, ...loaData, ...iaData].sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
      );

      setDocuments(allDocuments);
    } catch (err) {
      console.error("Error fetching documents:", err);
      if (err.response?.status === 401) {
        setError("Sesi login Anda telah berakhir. Silakan login kembali.");
      } else {
        setError("Gagal memuat data dokumen. Silakan coba lagi.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (id, type, filename) => {
    try {
      let response;
      if (type === 'moa') {
        response = await downloadMoa(id, 'signed');
      } else if (type === 'ia') {
        response = await downloadIa(id, 'signed');  // Tambahkan untuk IA
      } else {
        throw new Error("Type tidak didukung");
      }
      
      // Create blob URL and trigger download
      const blob = new Blob([response.data]);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename || 'dokumen_signed.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download error:", err);
      alert("Gagal mengunduh dokumen. Silakan coba lagi.");
    }
  };

  const renderStatus = (status) => {
    
    switch (status) {
      case "pending":
        return (
          <span className="flex items-center gap-1 text-yellow-600 font-semibold">
            <Clock className="w-4 h-4" /> Menunggu Proses
          </span>
        );
      case "signed":
      case "approved":
        return (
          <span className="flex items-center gap-1 text-green-600 font-semibold">
            <CheckCircle className="w-4 h-4" /> Selesai
          </span>
        );
      case "rejected":
        return (
          <span className="flex items-center gap-1 text-red-600 font-semibold">
            <XCircle className="w-4 h-4" /> Ditolak
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1 text-gray-600 font-semibold">
            <FileText className="w-4 h-4" /> {status.label || status}
          </span>
        );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 px-6 py-12">
        <div className="max-w-6xl mx-auto bg-white rounded-xl shadow p-8">
          <div className="flex flex-col items-center justify-center py-12">
            <Loader className="w-8 h-8 text-blue-600 animate-spin mb-4" />
            <p className="text-gray-600">Memuat data dokumen...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-12">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Status Pengajuan Dokumen
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Pantau status dokumen yang telah Anda ajukan
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!error && documents.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              Belum Ada Dokumen
            </h3>
            <p className="text-sm text-gray-500">
              Anda belum mengajukan dokumen apapun
            </p>
          </div>
        )}

        {/* Table */}
        {!error && documents.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100 text-gray-600 text-sm">
                  <th className="px-6 py-3 text-left">No</th>
                  <th className="px-6 py-3 text-left">Jenis Dokumen</th>
                  <th className="px-6 py-3 text-left">Tanggal Pengajuan</th>
                  <th className="px-6 py-3 text-left">Status</th>
                  <th className="px-6 py-3 text-left">Keterangan</th>
                  <th className="px-6 py-3 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((item, index) => (
                  <tr
                    key={`${item.type}-${item.id}`}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-4 text-gray-600">{index + 1}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-gray-800">
                          {item.jenis}
                        </p>
                        {item.type === 'moa' && item.original_filename && (
                          <p className="text-xs text-gray-500 mt-1">
                            {item.original_filename}
                          </p>
                        )}
                        {item.type === 'loa' && (
                          <p className="text-xs text-gray-500 mt-1">
                            {item.nama} - {item.nim}
                          </p>
                        )}
                        {item.type === 'ia' && (
                          <p className="text-xs text-gray-500 mt-1">
                            {item.nama} - {item.nim}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {item.tanggal}
                    </td>
                    <td className="px-6 py-4">
                      {renderStatus(item.status.label)}
                    </td>
                    <td className="px-6 py-4">
                      {item.status === 'rejected' && item.admin_notes ? (
                        <p className="text-xs text-red-600">{item.admin_notes}</p>
                      ) : item.status === 'signed' && item.signed_at ? (
                        <p className="text-xs text-green-600">
                          Ditandatangani pada {new Date(item.signed_at).toLocaleDateString('id-ID')}
                        </p>
                      ) : item.keterangan ? (
                        <p className="text-xs text-gray-500">{item.keterangan}</p>
                      ) : (
                        <span className="text-xs text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {item.status === "signed" && item.type === 'moa' || item.type === 'ia' ? (
                        <button
                          onClick={() => handleDownload(item.id, item.type, item.original_filename)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition"
                        >
                          <Download className="w-4 h-4" />
                          Unduh
                        </button>
                      ) : (
                        <span className="text-gray-400 text-sm">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Refresh Button */}
        {!error && documents.length > 0 && (
          <div className="mt-6 text-center">
            <button
              onClick={fetchDocuments}
              className="px-4 py-2 text-sm text-blue-600 hover:text-blue-700 hover:underline"
            >
              Muat Ulang Data
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default StatusSurat;