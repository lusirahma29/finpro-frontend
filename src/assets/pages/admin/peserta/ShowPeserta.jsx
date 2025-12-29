import { useState, useEffect } from "react";
import { ArrowLeft, Pencil, Shield, User } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { API } from "../../../../_api";

function DetailPeserta() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [peserta, setPeserta] = useState(null);

  useEffect(() => {
    fetchPeserta();
  }, [id]);

  const fetchPeserta = async () => {
    try {
      const response = await API.get(`/admin/peserta/${id}`);
      setPeserta(response.data.data);
    } catch (err) {
      console.error("Error fetching peserta:", err);
      alert("Gagal memuat data peserta");
      navigate("/admin/peserta");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10">
        <div>Loading...</div>
      </div>
    );
  }

  if (!peserta) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10">
        <div>Data tidak ditemukan</div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">
            Detail Peserta
          </h1>
        </div>

        <button
          onClick={() => navigate(`/admin/edit-peserta/${id}`)}
          className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
        >
          <Pencil className="w-4 h-4" />
          Edit
        </button>
      </div>

      {/* Card Detail */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        {/* Header Card dengan Role Badge */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              {peserta.role === "admin" ? (
                <Shield className="w-8 h-8" />
              ) : (
                <User className="w-8 h-8" />
              )}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{peserta.name}</h2>
              <span className="inline-block mt-1 px-3 py-1 bg-white/20 rounded-full text-sm">
                {peserta.role === "admin" ? "Administrator" : "Peserta"}
              </span>
            </div>
          </div>
        </div>

        {/* Body Card */}
        <div className="p-6 space-y-6"> 
          <DetailItem 
            label="Nama Lengkap" 
            value={peserta.name} 
          />
          
          <DetailItem 
            label="Email" 
            value={peserta.email} 
          />
          
          <DetailItem 
            label="Role" 
            value={
              <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                peserta.role === "admin" 
                  ? "bg-purple-100 text-purple-700" 
                  : "bg-blue-100 text-blue-700"
              }`}>
                {peserta.role === "admin" ? (
                  <>
                    <Shield className="w-4 h-4" />
                    Administrator
                  </>
                ) : (
                  <>
                    <User className="w-4 h-4" />
                    Peserta
                  </>
                )}
              </span>
            }
          />
          
          <DetailItem 
            label="Terdaftar Sejak" 
            value={new Date(peserta.created_at).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit"
            })} 
          />
          
          <DetailItem 
            label="Terakhir Diperbarui" 
            value={new Date(peserta.updated_at).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit"
            })} 
          />
        </div>
      </div>
    </div>
  );
}

function DetailItem({ label, value }) {
  return (
    <div className="border-b pb-4 last:border-b-0 last:pb-0">
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <div className="font-medium text-gray-800">
        {value}
      </div>
    </div>
  );
}

export default DetailPeserta;