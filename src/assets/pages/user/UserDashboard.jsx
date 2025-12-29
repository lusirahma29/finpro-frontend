import {
  FileText,
  Signature,
  FileSignature,
  Flower,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">

      {/* USER EMAIL */}
      <div className="bg-white rounded-xl shadow p-6 mb-10">
        <h2 className="text-xl font-bold text-gray-800">
          Selamat Datang
          <span className="text-blue-600 ml-2">
            {user?.email}!
          </span>
        </h2>
      </div>

      {/* MENU SURAT */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">

        {/* DOKUMEN LoA */}
        <div className="bg-white rounded-xl shadow hover:shadow-xl transition p-6 text-center">
          <div className="bg-cyan-500 w-16 h-16 mx-auto rounded-lg flex items-center justify-center mb-4">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-4">
            DOKUMEN LoA
          </h3>
          <button
            onClick={() => navigate("/form-loa")}
            className="w-full py-2 bg-blue-500 text-white rounded-lg font-semibold"
          >
            BUAT SURAT
          </button>
        </div>

        {/* DOKUMEN MoA */}
        <div className="bg-white rounded-xl shadow hover:shadow-xl transition p-6 text-center">
          <div className="bg-green-500 w-16 h-16 mx-auto rounded-lg flex items-center justify-center mb-4">
            <FileSignature className="w-8 h-8 text-white" />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-4">
            DOKUMEN MoA
          </h3>
          <button
            onClick={() => navigate("/upload-moa")}
            className="w-full py-2 bg-blue-500 text-white rounded-lg font-semibold"
          >
            UPLOAD MoA
          </button>
        </div>

        {/* DOKUMEN IA */}
        <div className="bg-white rounded-xl shadow hover:shadow-xl transition p-6 text-center">
          <div className="bg-purple-500 w-16 h-16 mx-auto rounded-lg flex items-center justify-center mb-4">
            <FileSignature className="w-8 h-8 text-white" />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-4">
            DOKUMEN IA
          </h3>
          <button
            onClick={() => navigate("/upload-ia")}
            className="w-full py-2 bg-blue-500 text-white rounded-lg font-semibold"
          >
            UPLOAD IA
          </button>
        </div>

        

        {/* STATUS */}
        <div className="bg-white rounded-xl shadow hover:shadow-xl transition p-6 text-center">
          <div className="bg-red-500 w-16 h-16 mx-auto rounded-lg flex items-center justify-center mb-4">
            <Flower className="w-8 h-8 text-white" />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-4">
            STATUS
          </h3>
          <button
            onClick={() => navigate("/status-surat")}
            className="w-full py-2 bg-blue-500 text-white rounded-lg font-semibold"
          >
            LIHAT STATUS
          </button>
        </div>

      </div>
    </div>
  );
}

export default UserDashboard;
