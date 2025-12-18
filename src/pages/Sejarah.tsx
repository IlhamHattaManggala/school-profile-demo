export default function Sejarah() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Sejarah Sekolah</h1>
          <div className="w-20 h-1 bg-orange-500 mb-8" />
          
          <div className="prose prose-lg max-w-none">
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <img
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=400&fit=crop&auto=format&q=80"
                alt="Sejarah Sekolah"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <div className="space-y-4 text-gray-700">
                <p>
                  Sekolah Kita didirikan pada tahun 1985 dengan visi untuk memberikan pendidikan berkualitas 
                  kepada masyarakat. Awalnya, sekolah ini hanya memiliki beberapa ruang kelas sederhana dan 
                  sejumlah kecil siswa.
                </p>
                <p>
                  Berkat dedikasi para pendiri dan dukungan masyarakat, sekolah ini terus berkembang. Pada tahun 
                  1995, sekolah memperluas fasilitasnya dengan menambahkan laboratorium dan perpustakaan. 
                  Perkembangan ini diikuti dengan peningkatan jumlah siswa dan prestasi akademik.
                </p>
                <p>
                  Pada tahun 2005, sekolah mengalami transformasi besar dengan pembangunan gedung baru yang modern 
                  dan lengkap. Fasilitas-fasilitas baru seperti laboratorium komputer, laboratorium IPA, dan 
                  aula serbaguna dibangun untuk mendukung proses pembelajaran.
                </p>
                <p>
                  Hingga saat ini, Sekolah Kita telah menjadi salah satu sekolah terkemuka di wilayah Jakarta 
                  Selatan. Sekolah ini telah meluluskan ribuan siswa yang berprestasi dan berkontribusi positif 
                  bagi masyarakat. Prestasi akademik dan non-akademik siswa terus meningkat dari tahun ke tahun.
                </p>
                <p>
                  Komitmen sekolah untuk terus berkembang dan memberikan pendidikan terbaik tetap menjadi prioritas. 
                  Dengan dukungan seluruh komponen sekolah, kami yakin dapat terus memberikan kontribusi positif 
                  bagi dunia pendidikan Indonesia.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-orange-500 text-white p-6 rounded-lg text-center">
                <div className="text-4xl font-bold mb-2">1985</div>
                <div className="text-sm">Tahun Berdiri</div>
              </div>
              <div className="bg-orange-500 text-white p-6 rounded-lg text-center">
                <div className="text-4xl font-bold mb-2">5000+</div>
                <div className="text-sm">Siswa Terluluskan</div>
              </div>
              <div className="bg-orange-500 text-white p-6 rounded-lg text-center">
                <div className="text-4xl font-bold mb-2">100+</div>
                <div className="text-sm">Guru & Staff</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

