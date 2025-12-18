export default function Kurikulum() {
  const kurikulum = [
    {
      title: 'Kurikulum Merdeka',
      description: 'Mengimplementasikan Kurikulum Merdeka yang memberikan kebebasan kepada sekolah untuk mengembangkan pembelajaran sesuai dengan karakteristik dan kebutuhan siswa.',
    },
    {
      title: 'Pembelajaran Berbasis Proyek',
      description: 'Mengintegrasikan pembelajaran berbasis proyek untuk mengembangkan kemampuan berpikir kritis, kreativitas, dan kolaborasi siswa.',
    },
    {
      title: 'Pendidikan Karakter',
      description: 'Mengintegrasikan pendidikan karakter dalam setiap mata pelajaran dan kegiatan sekolah untuk membentuk siswa yang berakhlak mulia.',
    },
    {
      title: 'Teknologi Informasi',
      description: 'Menggunakan teknologi informasi dan komunikasi dalam proses pembelajaran untuk meningkatkan efektivitas dan efisiensi pembelajaran.',
    },
    {
      title: 'Pembelajaran Berdiferensiasi',
      description: 'Menerapkan pembelajaran berdiferensiasi yang mengakomodasi berbagai gaya belajar dan kemampuan siswa.',
    },
    {
      title: 'Penilaian Autentik',
      description: 'Menggunakan penilaian autentik yang mengukur kemampuan siswa secara menyeluruh, tidak hanya aspek kognitif tetapi juga afektif dan psikomotorik.',
    },
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Kurikulum</h1>
          <div className="w-20 h-1 bg-orange-500 mb-8" />
          
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Sekolah menggunakan Kurikulum Merdeka yang memberikan fleksibilitas dalam pengembangan pembelajaran. 
              Kurikulum ini dirancang untuk mengembangkan kemampuan siswa secara holistik, tidak hanya aspek akademik 
              tetapi juga karakter, kreativitas, dan keterampilan abad 21.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Proses pembelajaran di sekolah mengedepankan pendekatan student-centered learning, di mana siswa 
              menjadi subjek aktif dalam proses pembelajaran. Guru berperan sebagai fasilitator yang membimbing 
              dan mengarahkan siswa untuk menemukan pengetahuan secara mandiri.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {kurikulum.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500 hover:shadow-xl transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-orange-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Mata Pelajaran</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                'Pendidikan Agama',
                'Pendidikan Pancasila',
                'Bahasa Indonesia',
                'Matematika',
                'IPA',
                'IPS',
                'Bahasa Inggris',
                'Seni Budaya',
                'PJOK',
                'Prakarya',
                'Informatika',
                'Muatan Lokal',
              ].map((subject) => (
                <div
                  key={subject}
                  className="bg-white rounded-lg p-4 text-center font-semibold text-gray-700 border border-orange-200 hover:border-orange-500 transition-colors"
                >
                  {subject}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

