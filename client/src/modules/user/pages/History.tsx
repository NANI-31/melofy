import { useEffect } from "react";
import { useUser } from "@/hooks";
import HistoryRow from "../components/HistoryRow";

const History = () => {
  const { history, loadHistory } = useUser();

  useEffect(() => {
    loadHistory();
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Listening History</h2>

      <div>
        {history.map((song) => (
          <HistoryRow key={song._id} song={song} />
        ))}
      </div>
    </div>
  );
};

export default History;
