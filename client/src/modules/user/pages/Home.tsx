import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchHistory, fetchLikedSongs } from "../user.slice";
import HomeSection from "../components/HomeSection";
import { SongList } from "@/components/music";

const Home = () => {
  const dispatch = useAppDispatch();
  const { history, likedSongs } = useAppSelector((s) => s.user);

  useEffect(() => {
    dispatch(fetchHistory());
    dispatch(fetchLikedSongs());
  }, []);

  return (
    <div className="space-y-10">
      <HomeSection title="Recently Played">
        <SongList songs={history.slice(0, 10)} />
      </HomeSection>

      <HomeSection title="Liked Songs">
        <SongList songs={likedSongs.slice(0, 10)} />
      </HomeSection>
    </div>
  );
};

export default Home;
