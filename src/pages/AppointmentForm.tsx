import { useParams } from "react-router-dom";
import { useState } from "react";

export default function AppointmentForm() {
  const { id } = useParams();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">Book Appointment with Doctor #{id}</h2>

      {submitted ? (
        <div className="bg-green-100 text-green-700 p-4 rounded">
          Appointment booked successfully!
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input className="w-full p-2 border rounded" placeholder="Patient Name" required />
          <input className="w-full p-2 border rounded" type="email" placeholder="Email" required />
          <input className="w-full p-2 border rounded" type="datetime-local" required />
          <button className="w-full bg-blue-600 text-white py-2 rounded" type="submit">
            Confirm Appointment
          </button>
        </form>
      )}
    </div>
  );
}
