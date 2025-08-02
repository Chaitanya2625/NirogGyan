import React, { useEffect, useState } from 'react';
import { fetchDoctors } from '../utils/api';
import DoctorList from '../components/DoctorList';
import { Doctor } from '../types/doctor';

export default function HomePage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  useEffect(() => {
    fetchDoctors().then(setDoctors);
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-center mb-4">Welcome to NirogGyan!</h1>
      <DoctorList doctors={doctors} />
    </div>
  );
}
