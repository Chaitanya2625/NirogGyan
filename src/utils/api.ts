import { Doctor } from "../types/doctor";

export const fetchDoctors = async (): Promise<Doctor[]> => {
  const response = await fetch("/doctors.json");
  return response.json();
};

export const fetchDoctorById = async (id: number): Promise<Doctor | undefined> => {
  const doctors = await fetchDoctors();
  return doctors.find(doc => doc.id === id);
};
