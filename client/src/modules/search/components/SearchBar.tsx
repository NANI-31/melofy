import { useEffect, useState } from "react";
import { useAppDispatch } from "@/app/hooks";
import { setQuery, searchAll } from "../search.slice";
import { useDebounce } from "@/hooks";

const SearchBar = () => {
  const dispatch = useAppDispatch();
  const [value, setValue] = useState("");
  const debouncedValue = useDebounce(value, 500);

  useEffect(() => {
    if (debouncedValue.trim()) {
      dispatch(setQuery(debouncedValue));
      dispatch(searchAll(debouncedValue));
    }
  }, [debouncedValue]);

  return (
    <input
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder="Search songs, artists, albums..."
      className="w-full p-3 rounded border"
    />
  );
};

export default SearchBar;
