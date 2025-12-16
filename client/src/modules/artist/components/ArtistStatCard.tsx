interface ArtistStatCardProps {
  label: string;
  value: number;
}

const ArtistStatCard = ({ label, value }: ArtistStatCardProps) => {
  return (
    <div className="rounded-lg border p-4 bg-white">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-2xl font-bold">{value.toLocaleString()}</p>
    </div>
  );
};

export default ArtistStatCard;
