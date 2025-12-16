import SearchBar from "../components/SearchBar";
import SearchTabs from "../components/SearchTabs";
import SongResults from "../components/SongResults";
import ArtistResults from "../components/ArtistResults";
import AlbumResults from "../components/AlbumResults";
import { useAppSelector } from "@/app/hooks";

const Search = () => {
  const { activeTab, loading } = useAppSelector((s) => s.search);

  return (
    <div className="space-y-6">
      <SearchBar />
      <SearchTabs />

      {loading && <p>Searching...</p>}

      {!loading && (
        <>
          {activeTab === "songs" && <SongResults />}
          {activeTab === "artists" && <ArtistResults />}
          {activeTab === "albums" && <AlbumResults />}
        </>
      )}
    </div>
  );
};

export default Search;
