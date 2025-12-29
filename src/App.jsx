import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import AdminDashboard from './assets/pages/admin/AdminDashboard';
import UserDashboard from './assets/pages/user/UserDashboard';
import FormLoA from './assets/components/user/formLoA';
import UploadMoA from './assets/components/user/UploadMoA';
import UploadIA from './assets/components/user/UploadIA';
import PermintaanTTD from './assets/components/user/PermintaanTTD';
import StatusSurat from './assets/components/user/StatusSurat';
import UserLayout from './assets/layout/UserLayout';
import AdminLayout from './assets/layout/AdminLayout';
import DataPeserta from './assets/pages/admin/peserta/DataPeserta';
import PermintaanSurat from './assets/pages/admin/PermintaanSurat';
import SuratSelesai from './assets/pages/admin/SuratSelesai';
import LoginPage from './assets/pages/auth/Login';
import TambahPeserta from './assets/pages/admin/peserta/TambahPeserta';
import DetailPeserta from './assets/pages/admin/peserta/ShowPeserta';
import EditPeserta from './assets/pages/admin/peserta/EditPeserta';
import CetakSurat from './assets/pages/admin/surat/CetakSurat';
import TtdSurat from './assets/pages/admin/surat/TtdSurat';
import GenerateLoaSurat from './assets/components/user/GenerateLoaSurat';

function App() {
  

  return (
   <BrowserRouter>
      <Routes>

        <Route path="/login" element={<LoginPage />} />

        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/peserta" element={<DataPeserta />} />
          <Route path="/admin/tambah-peserta" element={<TambahPeserta />} />
          <Route path="/admin/detail-peserta/:id" element={<DetailPeserta />} />
          <Route path="/admin/edit-peserta/:id" element={<EditPeserta />} />
          <Route path="/admin/surat-masuk" element={<PermintaanSurat />} />
          <Route path="/admin/surat-selesai" element={<SuratSelesai />} />
          <Route path="/admin/surat/:jenis/:id/ttd" element={<TtdSurat />} />
          <Route path="/admin/surat/loa/:id/generate" element={<GenerateLoaSurat />} />


          <Route
            path="/admin/cetak-surat/:id"
            element={<CetakSurat />}
          />
        </Route>
        
        
        <Route element={<UserLayout />}>
          <Route path="/user" element={<UserDashboard />} />
          <Route path="/form-loa" element={<FormLoA />} />
          <Route path="/upload-moa" element={<UploadMoA />} />
          <Route path="/upload-ia" element={<UploadIA />} />
          <Route path="/status-surat" element={<StatusSurat />} />
        </Route>


      </Routes>
    </BrowserRouter>
  );
}

export default App
