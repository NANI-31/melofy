import { musicApi } from "@/services/music.api";
import type { SearchResults } from "./search.types";

export const searchService = {
  async search(query: string): Promise<SearchResults> {
    const res = await musicApi.search(query);
    return res.data.data;
  },
};
