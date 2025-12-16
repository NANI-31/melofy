import { useAppSelector } from "@/app/hooks";

const PlayerDebug = () => {
  const player = useAppSelector((s) => s.player);

  return (
    <pre className="text-xs bg-black text-green-400 p-2 rounded">
      {JSON.stringify(player, null, 2)}
    </pre>
  );
};

export default PlayerDebug;
