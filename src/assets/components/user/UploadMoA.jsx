import { useState } from "react";
import { Send } from "lucide-react";
import { uploadMoa } from "../../../_services/moa";

function UploadMoA() {
  const [form, setForm] = useState({
    file: null,
    keterangan: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // validasi ukuran max 10MB
    if (file.size > 10 * 1024 * 1024) {
      setError("Ukuran file maksimal 10MB");
      e.target.value = "";
      return;
    }

    // validasi tipe file
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (!allowedTypes.includes(file.type)) {
      setError("Format file harus PDF, DOC, atau DOCX");
      e.target.value = "";
      return;
    }

    setForm({ ...form, file });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.file) {
      setError("Silakan pilih file terlebih dahulu");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", form.file);
      formData.append("keterangan", form.keterangan);

      const response = await uploadMoa(formData);
      console.log("Response:", response.data);

      await new Promise((resolve) => setTimeout(resolve, 1500));

      alert("Dokumen berhasil diupload");

      setForm({ file: null, keterangan: "" });
      document.querySelector('input[type="file"]').value = "";
    } catch {
      setError("Gagal mengupload dokumen. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-12">
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow p-8">

        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Upload Dokumen MoA
        </h1>

        {error && (
          <p className="mb-4 text-sm text-red-600 font-medium">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-semibold mb-2">
              File Dokumen MoA (PDF/DOC/DOCX)
            </label>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              disabled={loading}
              className="w-full border rounded-lg px-4 py-3 disabled:bg-gray-100"
            />
            {form.file && (
              <p className="text-xs text-gray-500 mt-1">
                {form.file.name} (
                {(form.file.size / 1024 / 1024).toFixed(2)} MB)
              </p>
            )}
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Keterangan (Opsional)
            </label>
            <textarea
              value={form.keterangan}
              onChange={(e) =>
                setForm({ ...form, keterangan: e.target.value })
              }
              disabled={loading}
              className="w-full border rounded-lg px-4 py-3 disabled:bg-gray-100"
              placeholder="Contoh: MoA kerjasama universitas..."
              rows={3}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold flex items-center justify-center gap-2 disabled:bg-gray-400"
          >
            {loading ? "Mengunggah..." : (
              <>
                <Send className="w-5 h-5" />
                Kirim Pengajuan
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
}

export default UploadMoA;
