import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchArtistStats } from "../artist.slice";
import ArtistStatCard from "../components/ArtistStatCard";

const ArtistDashboard = () => {
  const dispatch = useAppDispatch();
  const { stats, loading } = useAppSelector((s) => s.artist);

  useEffect(() => {
    dispatch(fetchArtistStats());
  }, []);

  if (loading || !stats) return <p>Loading...</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      <ArtistStatCard label="Songs" value={stats.totalSongs} />
      <ArtistStatCard label="Streams" value={stats.totalStreams} />
      <ArtistStatCard label="Followers" value={stats.totalFollowers} />
    </div>
  );
};

export default ArtistDashboard;
