import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  loginUser,
  registerUser,
  logoutUser,
  fetchCurrentUser,
} from "@/modules/auth/auth.slice";
import type { LoginPayload, RegisterPayload } from "@/modules/auth/auth.types";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);

  return {
    ...auth,

    login: (data: LoginPayload) => dispatch(loginUser(data)),

    register: (data: RegisterPayload) => dispatch(registerUser(data)),

    logout: () => dispatch(logoutUser()),

    loadUser: () => dispatch(fetchCurrentUser()),
  };
};
