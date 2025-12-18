import type { Teacher } from '../types';

interface TeacherCardProps {
  teacher: Teacher;
}

export default function TeacherCard({ teacher }: TeacherCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border-t-4 border-orange-500 hover:shadow-xl transition-all duration-300">
      <div className="relative h-64 overflow-hidden">
        <img
          src={teacher.image}
          alt={teacher.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{teacher.name}</h3>
        <p className="text-orange-500 font-semibold mb-2">{teacher.position}</p>
        {teacher.subject && (
          <p className="text-gray-600 text-sm mb-3">Mata Pelajaran: {teacher.subject}</p>
        )}
        {teacher.bio && (
          <p className="text-gray-600 text-sm">{teacher.bio}</p>
        )}
      </div>
    </div>
  );
}

