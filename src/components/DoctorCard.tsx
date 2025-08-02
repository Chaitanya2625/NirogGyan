import { Doctor } from "../types/doctor";
import { Link } from "react-router-dom";

export default function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <Link to={`/doctor/${doctor.id}`}>
      <div className="border rounded-md p-4 shadow hover:shadow-lg transition">
        <img src={doctor.image} alt={doctor.name} className="w-24 h-24 rounded-full mx-auto" />
        <h3 className="text-lg font-bold text-center mt-2">{doctor.name}</h3>
        <p className="text-center text-gray-600">{doctor.specialization}</p>
        <span className="block mt-2 text-center text-sm text-blue-500">{doctor.availability}</span>
      </div>
    </Link>
  );
}
