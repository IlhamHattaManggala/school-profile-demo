import { ekstrakurikuler } from '../data/mockData';

export default function Ekstrakurikuler() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Ekstrakurikuler</h1>
        <div className="w-20 h-1 bg-orange-500 mb-4" />
        <p className="text-gray-600 mb-12 max-w-7xl">
          Berbagai kegiatan ekstrakurikuler tersedia untuk mengembangkan bakat, minat, dan karakter siswa. 
          Setiap siswa dapat memilih ekstrakurikuler sesuai dengan minat dan bakatnya.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ekstrakurikuler.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md overflow-hidden border-t-4 border-orange-500 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{item.name}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

