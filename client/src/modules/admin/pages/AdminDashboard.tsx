import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchAdminStats } from "../admin.slice";
import StatCard from "../components/StatCard";

const AdminDashboard = () => {
  const dispatch = useAppDispatch();
  const { stats, loading } = useAppSelector((s) => s.admin);

  useEffect(() => {
    dispatch(fetchAdminStats());
  }, []);

  if (loading || !stats) return <p>Loading...</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatCard label="Users" value={stats.totalUsers} />
      <StatCard label="Artists" value={stats.totalArtists} />
      <StatCard label="Songs" value={stats.totalSongs} />
      <StatCard label="Streams" value={stats.totalStreams} />
    </div>
  );
};

export default AdminDashboard;
