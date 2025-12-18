import { Link } from 'react-router-dom';

export default function Akademik() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Akademik</h1>
          <div className="w-20 h-1 bg-orange-500 mb-8" />

          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Halaman akademik menyediakan informasi lengkap tentang kurikulum yang digunakan dan berbagai 
              kegiatan ekstrakurikuler yang dapat diikuti oleh siswa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              to="/akademik/kurikulum"
              className="bg-white rounded-lg shadow-md p-8 border-l-4 border-orange-500 hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Kurikulum</h3>
              <p className="text-gray-600">
                Pelajari kurikulum yang digunakan dan mata pelajaran yang diajarkan di sekolah
              </p>
            </Link>

            <Link
              to="/akademik/ekstrakurikuler"
              className="bg-white rounded-lg shadow-md p-8 border-l-4 border-orange-500 hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Ekstrakurikuler</h3>
              <p className="text-gray-600">
                Jelajahi berbagai kegiatan ekstrakurikuler yang tersedia untuk mengembangkan bakat siswa
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

