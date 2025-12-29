import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { FileText, Upload, Check, AlertCircle, X, User, Building2, BookOpen } from "lucide-react";
import { API } from "../../../_api";

export default function GenerateLoaSurat() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [loa, setLoa] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [nomorSurat, setNomorSurat] = useState("");
  const [adminNama, setAdminNama] = useState("");
  const [adminJabatan, setAdminJabatan] = useState("");
  const [ttdFile, setTtdFile] = useState(null);
  const [ttdPreview, setTtdPreview] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get(`/admin/surat/loa/${id}`);
        console.log('Data LOA:', res.data.data);
        setLoa(res.data.data);
      } catch (err) {
        console.error('Error fetching LOA:', err);
        setError("Gagal memuat data LOA");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleUploadTtd = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('File harus berupa gambar (PNG, JPG, JPEG)');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('Ukuran file maksimal 2MB');
      return;
    }

    setTtdFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setTtdPreview(e.target.result);
    reader.onerror = () => alert('Gagal membaca file');
    reader.readAsDataURL(file);
  };

  const handleRemoveTtd = () => {
    setTtdFile(null);
    setTtdPreview(null);
    const fileInput = document.getElementById('ttd-input');
    if (fileInput) fileInput.value = '';
  };

  const handleGenerate = async () => {
    // Validasi
    if (!nomorSurat.trim()) {
      alert("Nomor surat harus diisi");
      return;
    }

    if (!adminNama.trim()) {
      alert("Nama admin harus diisi");
      return;
    }

    if (!adminJabatan.trim()) {
      alert("Jabatan admin harus diisi");
      return;
    }

    if (!ttdFile) {
      alert("Tanda tangan harus diupload");
      return;
    }

    if (!window.confirm("Apakah data sudah benar?\n\nSetelah di-generate, LOA akan langsung selesai dan dipindahkan ke Surat Selesai.")) {
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("nomor_surat", nomorSurat);
      formData.append("admin_nama", adminNama);
      formData.append("admin_jabatan", adminJabatan);
      formData.append("ttd", ttdFile);

      const response = await API.post(`/admin/surat/loa/${id}/generate`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log('✅ Generate LOA berhasil:', response.data);

      alert("LOA berhasil di-generate!\n\nDokumen telah dipindahkan ke Surat Selesai.");
      
      window.location.href = "/admin/surat-masuk";
      
    } catch (err) {
      console.error(' Error generating LOA:', err);
      console.error('Error response:', err.response?.data);
      alert(err.response?.data?.message || "Gagal generate LOA");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
          <p className="text-red-700 font-medium mb-4">{error}</p>
          <button
            onClick={() => navigate("/admin/surat-masuk")}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Kembali ke Daftar Surat
          </button>
        </div>
      </div>
    );
  }

  if (!loa) {
    return (
      <div className="p-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
          <AlertCircle className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
          <p className="text-yellow-700">Data LOA tidak ditemukan</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Generate Letter of Acceptance</h1>
          <p className="text-sm text-gray-600 mt-1">Lengkapi form untuk generate dokumen LOA</p>
        </div>
        <button
          onClick={() => navigate("/admin/surat-masuk")}
          className="text-sm text-gray-600 hover:text-gray-800 hover:underline"
        >
          ← Kembali
        </button>
      </div>

      {/* DATA PEMOHON */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-blue-600" />
          Data Pemohon
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-gray-500 text-xs mb-1">Nama Lengkap</p>
            <p className="font-medium">{loa.nama}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-gray-500 text-xs mb-1">NIM</p>
            <p className="font-medium">{loa.nim}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-gray-500 text-xs mb-1">Universitas</p>
            <p className="font-medium">{loa.universitas}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-gray-500 text-xs mb-1">Email</p>
            <p className="font-medium">{loa.user?.email || loa.email || '-'}</p>
          </div>
          <div className="md:col-span-2 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-blue-700 text-xs mb-1 flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              Aktivitas
            </p>
            <p className="font-medium text-blue-900">{loa.aktivitas}</p>
          </div>
        </div>
      </div>

      {/* FORM GENERATE */}
      <div className="bg-white rounded-xl shadow p-6 space-y-6">
        <h2 className="font-semibold flex items-center gap-2">
          <FileText className="w-5 h-5 text-green-600" />
          Informasi Dokumen LOA
        </h2>

        {/* Nomor Surat */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nomor Surat <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={nomorSurat}
            onChange={(e) => setNomorSurat(e.target.value)}
            placeholder="Contoh: 131/LoA/NoN/SIBMandiri#3/NFA/VIII/2025"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            maxLength={100}
          />
          <p className="text-xs text-gray-500 mt-1">
            Format: [Nomor]/LoA/NoN/SIBMandiri#3/NFA/[Bulan]/[Tahun]
          </p>
        </div>

        {/* Admin Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nama Penandatangan <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={adminNama}
              onChange={(e) => setAdminNama(e.target.value)}
              placeholder="Contoh: Indah, S.E."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              maxLength={100}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Jabatan <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={adminJabatan}
              onChange={(e) => setAdminJabatan(e.target.value)}
              placeholder="Contoh: Program Manager"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              maxLength={100}
            />
          </div>
        </div>

        {/* Upload TTD */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload Tanda Tangan <span className="text-red-500">*</span>
          </label>
          
          {!ttdPreview ? (
            <div>
              <input
                id="ttd-input"
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                onChange={handleUploadTtd}
                className="block w-full text-sm border rounded-lg px-3 py-2 cursor-pointer
                           file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0
                           file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              <p className="text-xs text-gray-500 mt-2">
                Format: PNG, JPG, JPEG | Ukuran maksimal: 2MB
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                <div className="flex-grow">
                  <p className="text-sm text-green-700 font-medium">Tanda tangan berhasil diupload</p>
                  <p className="text-xs text-green-600">{ttdFile?.name}</p>
                </div>
                <button
                  onClick={handleRemoveTtd}
                  className="p-1 hover:bg-green-100 rounded"
                  title="Hapus tanda tangan"
                >
                  <X className="w-5 h-5 text-green-700" />
                </button>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border">
                <img
                  src={ttdPreview}
                  alt="Preview TTD"
                  className="h-20 w-auto object-contain border rounded bg-white"
                />
                <div className="text-sm text-gray-600">
                  <p className="font-medium">Preview Tanda Tangan</p>
                  <p className="text-xs">File siap untuk di-generate ke PDF</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* INFO BOX */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
        <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          Informasi Penting
        </h3>
        <ul className="text-sm text-blue-800 space-y-2">
          <li className="flex items-start gap-2">
            <span className="font-bold mt-0.5">•</span>
            <span>Pastikan semua data sudah <strong>benar dan lengkap</strong> sebelum generate</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold mt-0.5">•</span>
            <span>Dokumen LOA akan otomatis di-<strong>generate dalam format PDF</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold mt-0.5">•</span>
            <span>Tanda tangan akan otomatis ditempatkan pada <strong>posisi yang sesuai</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold mt-0.5">•</span>
            <span>Setelah generate, status LOA akan berubah menjadi <strong>"Selesai"</strong></span>
          </li>
        </ul>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex justify-end gap-3 pt-4">
        <button
          onClick={() => navigate("/admin/surat-masuk")}
          disabled={submitting}
          className="px-6 py-2.5 rounded-lg border-2 border-gray-300 text-gray-700 font-medium
                     hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Batal
        </button>
        <button
          onClick={handleGenerate}
          disabled={!nomorSurat || !adminNama || !adminJabatan || !ttdFile || submitting}
          className={`px-6 py-2.5 rounded-lg text-white font-medium transition flex items-center gap-2
            ${nomorSurat && adminNama && adminJabatan && ttdFile && !submitting
              ? "bg-green-600 hover:bg-green-700 shadow-sm hover:shadow-md" 
              : "bg-gray-300 cursor-not-allowed"
            }`}
        >
          {submitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Generating...</span>
            </>
          ) : (
            <>
              <FileText className="w-5 h-5" />
              <span>Generate LOA</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}