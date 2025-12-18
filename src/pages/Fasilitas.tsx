import FacilityCard from '../components/FacilityCard';
import { facilities } from '../data/mockData';

export default function Fasilitas() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Fasilitas Sekolah</h1>
        <div className="w-20 h-1 bg-orange-500 mb-4" />
        <p className="text-gray-600 mb-12 max-w-7xl">
          Sekolah dilengkapi dengan berbagai fasilitas modern dan lengkap untuk mendukung proses pembelajaran 
          yang optimal. Setiap fasilitas dirancang untuk memberikan pengalaman belajar yang nyaman dan efektif.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility) => (
            <FacilityCard key={facility.id} facility={facility} />
          ))}
        </div>
      </div>
    </div>
  );
}

