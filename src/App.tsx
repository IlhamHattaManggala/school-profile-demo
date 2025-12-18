import { Routes, Route } from 'react-router-dom';
import PageLayout from './components/PageLayout';
import Home from './pages/Home';
import Profil from './pages/Profil';
import Sejarah from './pages/Sejarah';
import VisiMisi from './pages/VisiMisi';
import GuruStaff from './pages/GuruStaff';
import Fasilitas from './pages/Fasilitas';
import Akademik from './pages/Akademik';
import Kurikulum from './pages/Kurikulum';
import Ekstrakurikuler from './pages/Ekstrakurikuler';
import BeritaList from './pages/BeritaList';
import BeritaDetail from './pages/BeritaDetail';
import PPDB from './pages/PPDB';
import Kontak from './pages/Kontak';

function App() {
  return (
    <Routes>
      <Route path="/" element={<PageLayout><Home /></PageLayout>} />
      
      {/* Profil Routes */}
      <Route path="/profil" element={<PageLayout><Profil /></PageLayout>} />
      <Route path="/profil/sejarah" element={<PageLayout><Sejarah /></PageLayout>} />
      <Route path="/profil/visi-misi" element={<PageLayout><VisiMisi /></PageLayout>} />
      <Route path="/profil/guru-staff" element={<PageLayout><GuruStaff /></PageLayout>} />
      <Route path="/profil/fasilitas" element={<PageLayout><Fasilitas /></PageLayout>} />
      
      {/* Akademik Routes */}
      <Route path="/akademik" element={<PageLayout><Akademik /></PageLayout>} />
      <Route path="/akademik/kurikulum" element={<PageLayout><Kurikulum /></PageLayout>} />
      <Route path="/akademik/ekstrakurikuler" element={<PageLayout><Ekstrakurikuler /></PageLayout>} />
      
      {/* Berita Routes */}
      <Route path="/berita" element={<PageLayout><BeritaList /></PageLayout>} />
      <Route path="/berita/:slug" element={<PageLayout><BeritaDetail /></PageLayout>} />
      
      {/* Other Routes */}
      <Route path="/ppdb" element={<PageLayout><PPDB /></PageLayout>} />
      <Route path="/kontak" element={<PageLayout><Kontak /></PageLayout>} />
    </Routes>
  );
}

export default App;
