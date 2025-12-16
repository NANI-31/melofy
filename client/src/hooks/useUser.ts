import { useAppDispatch, useAppSelector } from "@/app/index";
import {
  fetchUserProfile,
  updateUserProfile,
  fetchLikedSongs,
  fetchHistory,
} from "@/modules/user/user.slice";
import type { UpdateProfilePayload } from "@/modules/user/user.types";

export const useUser = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);

  return {
    ...user,

    loadProfile: () => dispatch(fetchUserProfile()),

    updateProfile: (data: UpdateProfilePayload) =>
      dispatch(updateUserProfile(data)),

    loadLikedSongs: () => dispatch(fetchLikedSongs()),

    loadHistory: () => dispatch(fetchHistory()),
  };
};
