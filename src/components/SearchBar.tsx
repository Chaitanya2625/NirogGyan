interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <input
      type="text"
      className="w-full p-2 border rounded-md"
      placeholder="Search by name or specialization..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
