import TeacherCard from '../components/TeacherCard';
import { teachers } from '../data/mockData';

export default function GuruStaff() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Guru & Staff</h1>
        <div className="w-20 h-1 bg-orange-500 mb-4" />
        <p className="text-gray-600 mb-12 max-w-7xl">
          Tim pengajar profesional dan berpengalaman yang berkomitmen untuk memberikan pendidikan terbaik 
          bagi siswa. Setiap guru memiliki dedikasi tinggi dalam mengembangkan potensi akademik dan karakter siswa.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teachers.map((teacher) => (
            <TeacherCard key={teacher.id} teacher={teacher} />
          ))}
        </div>
      </div>
    </div>
  );
}

