import { Link } from 'react-router-dom';

export default function Profil() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Profil Sekolah</h1>
          <div className="w-20 h-1 bg-orange-500 mb-8" />

          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Selamat datang di halaman profil Sekolah Kita. Di sini Anda dapat menemukan informasi lengkap 
              tentang sejarah, visi & misi, guru & staff, serta fasilitas yang tersedia di sekolah kami.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              to="/profil/sejarah"
              className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500 hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-2">Sejarah</h3>
              <p className="text-gray-600">Pelajari perjalanan panjang sekolah kami sejak didirikan</p>
            </Link>

            <Link
              to="/profil/visi-misi"
              className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500 hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-2">Visi & Misi</h3>
              <p className="text-gray-600">Ketahui visi, misi, dan nilai-nilai yang kami pegang</p>
            </Link>

            <Link
              to="/profil/guru-staff"
              className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500 hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-2">Guru & Staff</h3>
              <p className="text-gray-600">Kenali tim pengajar profesional dan berpengalaman</p>
            </Link>

            <Link
              to="/profil/fasilitas"
              className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500 hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-2">Fasilitas</h3>
              <p className="text-gray-600">Lihat fasilitas modern yang tersedia di sekolah</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

