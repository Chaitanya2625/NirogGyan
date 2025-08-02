import { Doctor } from "../types/doctor";
import { useNavigate } from "react-router-dom";
import { Stethoscope, ArrowRight } from "lucide-react";

type Props = {
  doctors: Doctor[];
};

export default function DoctorList({ doctors }: Props) {
  const navigate = useNavigate();

  if (!doctors || doctors.length === 0) {
    return <p className="text-center text-gray-500 mt-10">No doctors available.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 px-4">
      {doctors.map((doctor) => (
        <div
          key={doctor.id}
          className="bg-white border rounded-xl shadow-sm hover:shadow-md transition p-4 cursor-pointer flex flex-col items-center text-center"
          onClick={() => navigate(`/doctor/${doctor.id}`)}
        >
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-24 h-24 rounded-full object-cover border-2 border-blue-100"
          />
          <h3 className="mt-4 text-xl font-semibold text-blue-700">{doctor.name}</h3>
          <p className="text-gray-600 flex items-center justify-center gap-1 text-sm mt-1">
            <Stethoscope className="w-4 h-4" />
            {doctor.specialization}
          </p>
          <p className="text-sm text-green-600 mt-1">{doctor.availability}</p>
          <button className="mt-4 text-blue-500 hover:underline flex items-center gap-1 text-sm">
            View Profile <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
