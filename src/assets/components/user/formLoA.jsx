import { useState } from "react";
import { submitLoa } from "../../../_services/loa";

function FormLoA() {
  const [form, setForm] = useState({
    nama: "",
    nim: "",
    universitas: "",
    aktivitas: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null); // Reset error saat user mengetik
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await submitLoa(form);
      alert("Pengajuan LoA berhasil disimpan!");
      
      // Reset form
      setForm({
        nama: "",
        nim: "",
        universitas: "",
        aktivitas: "",
      });
      
      console.log("Response:", response.data);
    } catch (error) {
      console.error("ERROR API:", error.response?.data || error.message);
      
      
      if (error.response?.status === 401) {
        setError("Sesi login Anda telah berakhir. Silakan login kembali.");
      } else if (error.response?.status === 422) {
        setError("Data tidak valid. Periksa kembali form Anda.");
      } else if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError("Gagal menyimpan pengajuan. Silakan coba lagi.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      {/* CARD */}
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Form Pengajuan Surat LoA
        </h2>
        <p className="text-sm text-gray-500 mb-8">
          Lengkapi data berikut untuk pengajuan Letter of Acceptance
        </p>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Nama */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                name="nama"
                value={form.nama}
                onChange={handleChange}
                placeholder="Nama lengkap"
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                required
                disabled={loading}
              />
            </div>

            {/* NIM */}
            <div>
              <label className="block text-sm font-semibold mb-2">NIM</label>
              <input
                type="text"
                name="nim"
                value={form.nim}
                onChange={handleChange}
                placeholder="Nomor Induk Mahasiswa"
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                required
                disabled={loading}
              />
            </div>

            {/* Universitas */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">
                Universitas
              </label>
              <input
                type="text"
                name="universitas"
                value={form.universitas}
                onChange={handleChange}
                placeholder="Nama universitas"
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                required
                disabled={loading}
              />
            </div>

            {/* Aktivitas */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">
                Aktivitas
              </label>
              <textarea
                name="aktivitas"
                value={form.aktivitas}
                onChange={handleChange}
                placeholder="Contoh: Digital Marketing, Fullstack Web Developer, dll"
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                rows="3"
                required
                disabled={loading}
              />
            </div>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-bold transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            {loading ? "Menyimpan..." : "Simpan Pengajuan"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default FormLoA;