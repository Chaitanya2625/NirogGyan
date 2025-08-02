import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchDoctorById } from "../utils/api";
import { Doctor } from "../types/doctor";

export default function DoctorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    if (id) {
      fetchDoctorById(Number(id)).then((data) => {
        if (data) setDoctor(data);
      });
    }
  }, [id]);

  if (!doctor) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-xl mx-auto p-4">
      <img
        src={doctor.image}
        alt={doctor.name}
        className="w-32 h-32 rounded-full mx-auto"
      />
      <h2 className="text-2xl font-bold text-center mt-4">{doctor.name}</h2>
      <p className="text-center text-gray-600">{doctor.specialization}</p>
      <p className="text-center mt-1 text-blue-500">{doctor.availability}</p>

      <h3 className="mt-6 font-semibold">Available Dates:</h3>
      <ul className="list-disc list-inside">
        {doctor.schedule.map((date) => (
          <li key={date}>{date}</li>
        ))}
      </ul>

      <button
        onClick={() => navigate(`/book/${doctor.id}`)}
        className="mt-6 w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600"
      >
        Book Appointment
      </button>
    </div>
  );
}
