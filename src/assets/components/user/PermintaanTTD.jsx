import { Upload, Send, PenTool } from "lucide-react";

function PermintaanTTD() {
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-12">
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-lg p-8">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center">
            <PenTool className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Permintaan Tanda Tangan
            </h1>
            <p className="text-sm text-gray-500">
              Upload dokumen untuk ditandatangani atasan
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-6">
          
          {/* Jenis Surat */}
          <div>
            <label className="block font-semibold text-sm mb-2">
              Jenis Dokumen
            </label>
            <select className="w-full border rounded-lg px-4 py-3">
              <option value="">Pilih jenis dokumen</option>
              <option>Surat Pernyataan</option>
              <option>Surat Komitmen</option>
              <option>Surat Pernyataan Berdampak</option>
              <option>Dokumen Lainnya</option>
            </select>
          </div>

          {/* Upload File */}
          <div>
            <label className="block font-semibold text-sm mb-2">
              Upload Dokumen (PDF / DOCX)
            </label>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          {/* Keterangan */}
          <div>
            <label className="block font-semibold text-sm mb-2">
              Keterangan (Opsional)
            </label>
            <textarea
              rows={3}
              placeholder="Contoh: Dokumen untuk pengajuan kegiatan..."
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          {/* Submit */}
          <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold flex items-center justify-center gap-2">
            <Send className="w-5 h-5" />
            Kirim Permintaan TTD
          </button>

        </div>
      </div>
    </div>
  );
}

export default PermintaanTTD;
