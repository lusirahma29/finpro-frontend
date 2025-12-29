import { useParams, useNavigate } from "react-router-dom";

function KonfirmasiSurat() {
  const params = useParams();
    const id = params.id;

    console.log("ID:", id);
  const navigate = useNavigate();

  // Dummy data (nanti ganti API)
  const data = {
    nama: "Devi",
    nik: "3525104805090002",
    jenisKelamin: "Perempuan",
    agama: "Islam",
    tempatLahir: "Gresik",
    tanggalLahir: "11 Juli 2021",
    pekerjaan: "Mahasiswa",
    kewarganegaraan: "WNI",
    alamat:
      "Dsn. Karang, Desa Pongangan, Kec. Manyar, Kab. Gresik",
    keperluan: "Pembuatan Surat Keterangan Berkelakuan Baik",
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // TODO: POST / PUT ke API
    alert("Surat berhasil dikonfirmasi");
    navigate("/admin/surat-selesai");
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 bg-white rounded-xl shadow">

      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Konfirmasi Surat
      </h1>

      <form onSubmit={handleSubmit} className="space-y-8">

        {/* Informasi Surat */}
        <div>
          <h2 className="font-semibold text-gray-700 mb-4">
            Informasi Surat
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm text-gray-600">
                Tanda Tangan
              </label>
              <select
                required
                className="w-full mt-1 border rounded-lg px-3 py-2"
              >
                <option value="">-- Pilih Tanda Tangan --</option>
                <option>Kepala Desa (Anang Wahyudi)</option>
                <option>PLT Kepala Desa (Slamet Fitranto)</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-600">
                Nomor Surat
              </label>
              <input
                type="text"
                required
                placeholder="Masukkan Nomor Surat"
                className="w-full mt-1 border rounded-lg px-3 py-2"
              />
            </div>
          </div>
        </div>

        {/* Informasi Penduduk */}
        <div>
          <h2 className="font-semibold text-gray-700 mb-4">
            Informasi Penduduk
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <Input label="Nama Lengkap" value={data.nama} />
            <Input label="NIK" value={data.nik} />
            <Input label="Jenis Kelamin" value={data.jenisKelamin} />
            <Input label="Agama" value={data.agama} />
            <Input
              label="Tempat, Tanggal Lahir"
              value={`${data.tempatLahir}, ${data.tanggalLahir}`}
            />
            <Input label="Pekerjaan" value={data.pekerjaan} />
            <Input label="Kewarganegaraan" value={data.kewarganegaraan} />
            <Input label="Alamat" value={data.alamat} />
          </div>
        </div>

        {/* Informasi Surat */}
        <div>
          <h2 className="font-semibold text-gray-700 mb-4">
            Keperluan
          </h2>

          <textarea
            value={data.keperluan}
            disabled
            className="w-full border rounded-lg px-3 py-2 bg-gray-100"
          />
        </div>

        {/* Action */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-4 py-2 border rounded-lg"
          >
            Batal
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Konfirmasi
          </button>
        </div>

      </form>
    </div>
  );
}

/* Reusable Input */
function Input({ label, value }) {
  return (
    <div>
      <label className="text-sm text-gray-600">{label}</label>
      <input
        value={value}
        disabled
        className="w-full mt-1 border rounded-lg px-3 py-2 bg-gray-100"
      />
    </div>
  );
}

export default KonfirmasiSurat;
