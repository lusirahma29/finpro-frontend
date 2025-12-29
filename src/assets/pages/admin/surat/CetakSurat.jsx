import { useEffect } from "react";
import { useParams } from "react-router-dom";

function CetakSurat() {
  const params = useParams();
    const id = params.id;

    console.log("ID:", id);

  // Dummy data → nanti dari API
  const surat = {
    noSurat: "123",
    nama: "Devi",
    nik: "3525104805090002",
    alamat: "Desa Pongangan, Kecamatan Manyar",
    jenis: "Surat Keterangan Domisili",
    tanggal: "11 Juli 2025",
    ttd: "Kepala Desa",
  };

  useEffect(() => {
    setTimeout(() => {
      window.print();
    }, 500);
  }, []);

  return (
    <div className="p-10 text-black text-sm">

      {/* KOP SURAT */}
      <div className="text-center border-b pb-4 mb-6">
        <h1 className="text-lg font-bold uppercase">
          Pemerintah Desa Pongangan
        </h1>
        <p>Kecamatan Manyar, Kabupaten Gresik</p>
        <p className="text-xs">Jl. Raya Pongangan No. 12</p>
      </div>

      {/* JUDUL */}
      <h2 className="text-center font-bold underline mb-6">
        {surat.jenis}
      </h2>

      {/* ISI */}
      <p className="mb-4">
        Yang bertanda tangan di bawah ini, menerangkan bahwa:
      </p>

      <table className="mb-6">
        <tbody>
          <tr>
            <td className="pr-4">Nama</td>
            <td>: {surat.nama}</td>
          </tr>
          <tr>
            <td className="pr-4">NIK</td>
            <td>: {surat.nik}</td>
          </tr>
          <tr>
            <td className="pr-4">Alamat</td>
            <td>: {surat.alamat}</td>
          </tr>
        </tbody>
      </table>

      <p className="mb-6">
        Surat ini dibuat untuk keperluan administrasi dan dapat
        dipergunakan sebagaimana mestinya.
      </p>

      {/* TTD */}
      <div className="text-right mt-10">
        <p>Pongangan, {surat.tanggal}</p>
        <p className="mt-16 font-semibold">
          {surat.ttd}
        </p>
      </div>

    </div>
  );
}

export default CetakSurat;
