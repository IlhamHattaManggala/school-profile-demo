import Button from '../components/Button';

export default function PPDB() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Penerimaan Peserta Didik Baru</h1>
          <div className="w-20 h-1 bg-orange-500 mb-8" />

          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 mb-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 text-lg mb-6">
                Kami mengundang putra-putri Anda untuk bergabung dengan keluarga besar Sekolah Kita. 
                Pendaftaran PPDB Tahun Ajaran 2024/2025 telah dibuka.
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mb-4 mt-8">Jadwal Pendaftaran</h2>
              <div className="bg-orange-50 rounded-lg p-6 mb-6">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-3 font-bold">•</span>
                    <span><strong>Pendaftaran Online:</strong> 15 Januari - 28 Februari 2024</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-3 font-bold">•</span>
                    <span><strong>Verifikasi Dokumen:</strong> 1 - 10 Maret 2024</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-3 font-bold">•</span>
                    <span><strong>Pengumuman:</strong> 15 Maret 2024</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-3 font-bold">•</span>
                    <span><strong>Daftar Ulang:</strong> 18 - 25 Maret 2024</span>
                  </li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold text-gray-800 mb-4 mt-8">Persyaratan Pendaftaran</h2>
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="font-bold text-lg mb-3 text-gray-800">Untuk Calon Siswa Baru:</h3>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>Fotokopi akta kelahiran (legalisir)</li>
                  <li>Fotokopi kartu keluarga</li>
                  <li>Pas foto 3x4 (2 lembar) dan 2x3 (2 lembar)</li>
                  <li>Fotokopi rapor kelas 5 dan 6 SD (untuk SMP) atau kelas 7, 8, 9 (untuk SMA)</li>
                  <li>Fotokopi sertifikat prestasi (jika ada)</li>
                  <li>Surat keterangan sehat dari dokter</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold text-gray-800 mb-4 mt-8">Cara Pendaftaran</h2>
              <div className="space-y-4 text-gray-700">
                <div className="flex items-start">
                  <span className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                    1
                  </span>
                  <div>
                    <h3 className="font-bold mb-1">Daftar Online</h3>
                    <p>Kunjungi website pendaftaran dan isi formulir pendaftaran secara online</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                    2
                  </span>
                  <div>
                    <h3 className="font-bold mb-1">Upload Dokumen</h3>
                    <p>Upload semua dokumen yang diperlukan dalam format PDF atau JPG</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                    3
                  </span>
                  <div>
                    <h3 className="font-bold mb-1">Verifikasi</h3>
                    <p>Datang ke sekolah untuk verifikasi dokumen asli sesuai jadwal</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                    4
                  </span>
                  <div>
                    <h3 className="font-bold mb-1">Pengumuman</h3>
                    <p>Cek pengumuman di website atau datang langsung ke sekolah</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                <h3 className="font-bold text-lg mb-2 text-gray-800">Informasi Kontak PPDB</h3>
                <p className="text-gray-700 mb-2">
                  <strong>Panitia PPDB:</strong> (021) 1234-5678
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Email:</strong> ppdb@sekolah.sch.id
                </p>
                <p className="text-gray-700">
                  <strong>Alamat:</strong> Jl. Pendidikan No. 123, Jakarta Selatan
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button size="lg" to="/kontak">
              Hubungi Kami untuk Informasi Lebih Lanjut
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

