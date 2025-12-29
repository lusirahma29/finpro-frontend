import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API } from "../../../../_api";
import { Move, ZoomIn, ZoomOut, Check, AlertCircle, X } from "lucide-react";

export default function TtdSurat() {
  const { id, jenis } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [surat, setSurat] = useState(null);
  const [ttdFile, setTtdFile] = useState(null);
  const [ttdPreview, setTtdPreview] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  
  // Signature positioning state
  const [signaturePosition, setSignaturePosition] = useState({ x: 50, y: 400 });
  const [signatureSize, setSignatureSize] = useState({ width: 150, height: 80 });
  const [isDragging, setIsDragging] = useState(false);
  
  const containerRef = useRef(null);
  const dragStartPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const endpoint = `/admin/surat/${jenis}/${id}`;
        const res = await API.get(endpoint);
        console.log('Data surat:', res.data.data); 
        setSurat(res.data.data);
      } catch (err) {
        console.error('Error fetching surat:', err);
        setError("Gagal memuat data surat");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, jenis]);

  const handleUploadTtd = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validasi tipe file
    if (!file.type.startsWith('image/')) {
      alert('File harus berupa gambar (PNG, JPG, JPEG)');
      return;
    }

    // Validasi ukuran file (max 2MB)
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
    // Reset input file
    const fileInput = document.getElementById('ttd-input');
    if (fileInput) fileInput.value = '';
  };

  const handleMouseDown = (e) => {
    if (!ttdPreview) return;
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    
    dragStartPos.current = {
      x: e.clientX - signaturePosition.x,
      y: e.clientY - signaturePosition.y
    };
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !containerRef.current) return;
    
    const container = containerRef.current.getBoundingClientRect();
    let newX = e.clientX - dragStartPos.current.x;
    let newY = e.clientY - dragStartPos.current.y;
    
    // Batasi agar tidak keluar container
    newX = Math.max(0, Math.min(newX, container.width - signatureSize.width));
    newY = Math.max(0, Math.min(newY, container.height - signatureSize.height));
    
    setSignaturePosition({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging, signatureSize.width, signatureSize.height]);

  const adjustSize = (increment) => {
    setSignatureSize(prev => {
      const newWidth = increment > 0 
        ? Math.min(300, prev.width + 20) 
        : Math.max(80, prev.width - 20);
      const newHeight = increment > 0 
        ? Math.min(160, prev.height + 10) 
        : Math.max(40, prev.height - 10);

      // Pastikan signature tidak keluar container setelah resize
      if (containerRef.current) {
        const container = containerRef.current.getBoundingClientRect();
        if (signaturePosition.x + newWidth > container.width) {
          setSignaturePosition(prev => ({
            ...prev,
            x: container.width - newWidth
          }));
        }
        if (signaturePosition.y + newHeight > container.height) {
          setSignaturePosition(prev => ({
            ...prev,
            y: container.height - newHeight
          }));
        }
      }

      return { width: newWidth, height: newHeight };
    });
  };

  const handleApprove = async () => {
    if (!ttdFile) {
      alert("Silakan upload tanda tangan terlebih dahulu");
      return;
    }

    if (!window.confirm("Apakah posisi tanda tangan sudah sesuai?\n\nSetelah disetujui, dokumen akan diproses dan surat akan dipindahkan ke halaman Surat Selesai.")) {
      return;
    }

    setSubmitting(true);

    try {
      const endpoint = `/admin/surat/${jenis}/${id}/approve`;
      const formData = new FormData();
      formData.append("ttd", ttdFile);
      
      // Kirim koordinat dan ukuran tanda tangan
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const containerHeight = containerRef.current.offsetHeight;
        
        formData.append("ttd_x", (signaturePosition.x / containerWidth * 100).toFixed(2));
        formData.append("ttd_y", (signaturePosition.y / containerHeight * 100).toFixed(2));
        formData.append("ttd_width", (signatureSize.width / containerWidth * 100).toFixed(2));
        formData.append("ttd_height", (signatureSize.height / containerHeight * 100).toFixed(2));
      }

      const response = await API.post(endpoint, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log('Approve response:', response.data);

      alert("Surat berhasil disetujui dan ditandatangani!\n\nDokumen telah dipindahkan ke Surat Selesai.");
      
      // PENTING: Redirect ke halaman surat masuk dan force refresh
      navigate("/admin/surat-masuk", { replace: true });
      
      // Force reload untuk refresh data
    setTimeout(() => {
      window.location.href = "/admin/surat-masuk";
    }, 100);
      
    } catch (err) {
      console.error('Error approving surat:', err);
      console.error('Error response:', err.response?.data);
      alert(err.response?.data?.message || "Gagal menyetujui surat");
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

  if (!surat) {
    return (
      <div className="p-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
          <AlertCircle className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
          <p className="text-yellow-700">Data surat tidak ditemukan</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">
          Konfirmasi & Tanda Tangan {jenis?.toUpperCase()}
        </h1>
        <button
          onClick={() => navigate("/admin/surat-masuk")}
          className="text-sm text-gray-600 hover:text-gray-800 hover:underline"
        >
          ← Kembali
        </button>
      </div>

      {/* DETAIL SURAT */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="font-semibold mb-4">Detail Pemohon</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Nama</p>
            <p className="font-medium">{surat.user?.name || surat.nama || '-'}</p>
          </div>
          <div>
            <p className="text-gray-500">Email</p>
            <p className="font-medium">{surat.user?.email || surat.email || '-'}</p>
          </div>
          <div>
            <p className="text-gray-500">Jenis Surat</p>
            <p className="font-medium uppercase">{jenis}</p>
          </div>
          <div>
            <p className="text-gray-500">Status</p>
            <span className="inline-block px-3 py-1 rounded-full text-xs bg-yellow-100 text-yellow-700 font-medium">
              {surat.status || 'pending'}
            </span>
          </div>
        </div>
      </div>

      {/* UPLOAD TTD */}
      <div className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="font-semibold">Upload Tanda Tangan</h2>
        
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
            
            {/* Preview TTD */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border">
              <img
                src={ttdPreview}
                alt="Preview TTD"
                className="h-20 w-auto object-contain border rounded bg-white"
              />
              <div className="text-sm text-gray-600">
                <p className="font-medium">Preview Tanda Tangan</p>
                <p className="text-xs">Ukuran: {signatureSize.width}x{signatureSize.height}px</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* DOCUMENT PREVIEW WITH SIGNATURE PLACEMENT */}
      <div className="bg-white rounded-xl shadow p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h2 className="font-semibold">Posisikan Tanda Tangan pada Dokumen</h2>
          
          {ttdPreview && (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600 flex items-center gap-1">
                <Move className="w-4 h-4" />
                <span className="hidden sm:inline">Drag untuk memindahkan</span>
              </span>
              <div className="flex gap-1 border rounded-lg overflow-hidden">
                <button
                  onClick={() => adjustSize(-1)}
                  className="p-2 hover:bg-gray-50 border-r transition"
                  title="Perkecil"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={() => adjustSize(1)}
                  className="p-2 hover:bg-gray-50 transition"
                  title="Perbesar"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div 
          ref={containerRef}
          className="relative border-2 rounded-lg bg-gray-50 overflow-hidden"
          style={{ 
            minHeight: "600px",
            cursor: isDragging ? "grabbing" : "default",
            userSelect: "none"
          }}
        >
          {/* PDF/Document Preview */}
          {surat.file_url || surat.file_path || surat.dokumen_url ? (
            <iframe
              src={surat.file_url || surat.file_path || surat.dokumen_url}
              className="w-full h-[600px] border-0 pointer-events-none"
              title="Preview Surat"
              onError={(e) => {
                console.error('Error loading PDF:', surat.file_url || surat.file_path);
                e.target.style.display = 'none';
                e.target.nextElementSibling?.classList.remove('hidden');
              }}
            />
          ) : null}
          
          {/* Fallback jika iframe error atau file_url tidak ada */}
          {(!surat.file_url && !surat.file_path && !surat.dokumen_url) && (
            <div className="flex items-center justify-center h-[600px] text-gray-400">
              <div className="text-center">
                <AlertCircle className="w-16 h-16 mx-auto mb-3 opacity-50" />
                <p className="text-lg font-medium">File dokumen tidak tersedia</p>
                <p className="text-sm mt-2">Pastikan user telah mengupload dokumen</p>
                <div className="mt-4 text-xs text-gray-500 bg-gray-100 p-3 rounded">
                  <p className="font-mono">Debug Info:</p>
                  <p>file_url: {surat.file_url || 'null'}</p>
                  <p>file_path: {surat.file_path || 'null'}</p>
                  <p>dokumen_url: {surat.dokumen_url || 'null'}</p>
                </div>
              </div>
            </div>
          )}

          {/* Draggable Signature Overlay */}
          {ttdPreview && (
            <div
              style={{
                position: "absolute",
                left: `${signaturePosition.x}px`,
                top: `${signaturePosition.y}px`,
                width: `${signatureSize.width}px`,
                height: `${signatureSize.height}px`,
                cursor: isDragging ? "grabbing" : "grab",
                zIndex: 10,
                border: "2px dashed #3B82F6",
                backgroundColor: "rgba(59, 130, 246, 0.1)",
                borderRadius: "6px",
                boxShadow: isDragging ? "0 4px 12px rgba(0,0,0,0.15)" : "0 2px 8px rgba(0,0,0,0.1)",
                transition: isDragging ? "none" : "box-shadow 0.2s"
              }}
              onMouseDown={handleMouseDown}
            >
              <img
                src={ttdPreview}
                alt="Tanda Tangan"
                className="w-full h-full object-contain pointer-events-none p-1"
                draggable={false}
              />
              <div className="absolute -top-7 left-0 bg-blue-600 text-white text-xs px-2 py-1 rounded pointer-events-none shadow-sm">
                Tanda Tangan
              </div>
            </div>
          )}
        </div>

        {!ttdPreview && (
          <div className="text-center py-8">
            <p className="text-gray-500">
              Upload tanda tangan terlebih dahulu untuk memposisikannya pada dokumen
            </p>
          </div>
        )}
      </div>

      {/* INSTRUCTIONS */}
      {ttdPreview && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
          <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Panduan Penggunaan
          </h3>
          <ul className="text-sm text-blue-800 space-y-2">
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span><strong>Klik dan drag</strong> kotak biru untuk memindahkan posisi tanda tangan</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span>Gunakan tombol <strong>zoom in/out</strong> untuk mengatur ukuran tanda tangan</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span>Pastikan posisi dan ukuran sudah sesuai sebelum klik <strong>"Simpan & Setujui"</strong></span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span>Koordinat akan disimpan untuk pemrosesan dokumen final</span>
            </li>
          </ul>
        </div>
      )}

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
          onClick={handleApprove}
          disabled={!ttdPreview || submitting}
          className={`px-6 py-2.5 rounded-lg text-white font-medium transition flex items-center gap-2
            ${ttdPreview && !submitting
              ? "bg-blue-600 hover:bg-blue-700 shadow-sm hover:shadow-md" 
              : "bg-gray-300 cursor-not-allowed"
            }`}
        >
          {submitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Memproses...</span>
            </>
          ) : (
            <>
              <Check className="w-5 h-5" />
              <span>Simpan & Setujui</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}