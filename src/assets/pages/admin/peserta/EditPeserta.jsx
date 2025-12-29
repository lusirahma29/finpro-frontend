import { useState, useEffect } from "react";
import { Save, ArrowLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { API } from "../../../../_api";

function EditPeserta() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "user",
    password: "",
    password_confirmation: ""
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchPeserta();
  }, [id]);

  const fetchPeserta = async () => {
    try {
      const response = await API.get(`/admin/edit-peserta/${id}`);
      const data = response.data.data;
      setForm({
        name: data.name,
        email: data.email,
        role: data.role,
        password: "",
        password_confirmation: ""
      });
    } catch (err) {
      console.error("Error fetching peserta:", err);
      alert("Gagal memuat data peserta");
      navigate("/admin/peserta");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear error saat user mulai mengetik
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    // Validasi password jika diisi
    if (form.password) {
      if (form.password !== form.password_confirmation) {
        setErrors({ password_confirmation: "Password dan konfirmasi password tidak cocok!" });
        return;
      }
      if (form.password.length < 8) {
        setErrors({ password: "Password minimal 8 karakter!" });
        return;
      }
    }

    setSubmitting(true);

    try {
      const payload = {
        name: form.name,
        email: form.email,
        role: form.role
      };

      // Hanya kirim password jika diisi
      if (form.password) {
        payload.password = form.password;
        payload.password_confirmation = form.password_confirmation;
      }

      await API.put(`/admin/edit-peserta/${id}`, payload);
      alert("Data peserta berhasil diperbarui");
      navigate("/admin/peserta");
    } catch (err) {
      console.error("Error updating peserta:", err);
      
      // Handle validation errors dari backend
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        alert(err.response?.data?.message || "Gagal memperbarui peserta");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">
          Edit Data Peserta
        </h1>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow p-6 space-y-6"
      >
        {/* Nama */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Nama Lengkap <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Nama lengkap"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name[0]}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="email@example.com"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email[0]}</p>
          )}
        </div>

        {/* Role */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Role <span className="text-red-500">*</span>
          </label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          >
            <option value="user">User (Peserta)</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {/* Divider */}
        <div className="border-t pt-6">
          <p className="text-sm font-medium text-gray-700 mb-4">
            Ganti Password (opsional)
          </p>
          <p className="text-xs text-gray-500 mb-4">
            Kosongkan jika tidak ingin mengubah password
          </p>

          {/* Password */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Password Baru
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Minimal 8 karakter"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                minLength={8}
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password[0]}</p>
              )}
            </div>

            {/* Konfirmasi Password */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Konfirmasi Password Baru
              </label>
              <input
                type="password"
                name="password_confirmation"
                value={form.password_confirmation}
                onChange={handleChange}
                placeholder="Ulangi password baru"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                minLength={8}
              />
              {errors.password_confirmation && (
                <p className="text-red-500 text-xs mt-1">{errors.password_confirmation}</p>
              )}
            </div>
          </div>
        </div>

        {/* Action */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => navigate("/admin/peserta")}
            className="px-5 py-2 border rounded-lg hover:bg-gray-100"
            disabled={submitting}
          >
            Batal
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            disabled={submitting}
          >
            <Save className="w-4 h-4" />
            {submitting ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditPeserta;