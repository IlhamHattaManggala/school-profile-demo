export default function VisiMisi() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Visi & Misi</h1>
          <div className="w-20 h-1 bg-orange-500 mb-12" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Visi */}
            <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-orange-500">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center text-xl mr-4">
                  V
                </span>
                Visi
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                Menjadi sekolah unggul yang menghasilkan lulusan berkarakter, berprestasi, dan siap menghadapi 
                tantangan global dengan mengedepankan nilai-nilai kejujuran, kedisiplinan, dan kepedulian sosial.
              </p>
            </div>

            {/* Misi */}
            <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-orange-500">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center text-xl mr-4">
                  M
                </span>
                Misi
              </h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 font-bold">1.</span>
                  <span>Menyelenggarakan pendidikan yang berkualitas dengan kurikulum yang relevan dan inovatif</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 font-bold">2.</span>
                  <span>Mengembangkan karakter siswa melalui pembiasaan nilai-nilai positif dan kegiatan keagamaan</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 font-bold">3.</span>
                  <span>Meningkatkan kompetensi guru melalui pelatihan dan pengembangan profesional berkelanjutan</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 font-bold">4.</span>
                  <span>Menyediakan fasilitas pembelajaran yang modern dan memadai</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 font-bold">5.</span>
                  <span>Membangun kerjasama dengan orang tua dan masyarakat untuk mendukung keberhasilan pendidikan</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 font-bold">6.</span>
                  <span>Mengembangkan potensi siswa melalui kegiatan akademik dan non-akademik yang beragam</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Nilai-Nilai */}
          <div className="mt-12 bg-gray-50 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Nilai-Nilai Sekolah</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <h3 className="font-bold text-lg mb-2">Kejujuran</h3>
                <p className="text-gray-600">Integritas dalam setiap tindakan dan perkataan</p>
              </div>
              <div className="text-center">
                <h3 className="font-bold text-lg mb-2">Kedisiplinan</h3>
                <p className="text-gray-600">Konsistensi dalam menjalankan aturan dan komitmen</p>
              </div>
              <div className="text-center">
                <h3 className="font-bold text-lg mb-2">Kepedulian</h3>
                <p className="text-gray-600">Rasa empati dan tanggung jawab sosial</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

