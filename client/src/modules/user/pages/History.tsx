import { useEffect } from "react";
import { useUser } from "@/hooks/useUser";

const History = () => {
  const { history, loadHistory } = useUser();

  useEffect(() => {
    loadHistory();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Listening History</h2>
      <ul className="space-y-2">
        {history.map((id) => (
          <li key={id} className="border p-2 rounded">
            Song ID: {id}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default History;
