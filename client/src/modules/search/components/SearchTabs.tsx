import type { SearchTab } from "../search.types";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { setActiveTab } from "../search.slice";

const tabs: SearchTab[] = ["songs", "artists", "albums"];

const SearchTabs = () => {
  const dispatch = useAppDispatch();
  const activeTab = useAppSelector((s) => s.search.activeTab);

  return (
    <div className="flex gap-4 border-b">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => dispatch(setActiveTab(tab))}
          className={`pb-2 capitalize ${
            activeTab === tab
              ? "border-b-2 border-[var(--color-primary)] font-semibold"
              : "text-gray-500"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default SearchTabs;
