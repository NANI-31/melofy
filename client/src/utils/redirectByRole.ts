import type { UserRole } from "@/modules/auth/auth.types";
import { ROUTES } from "@/routes";

export const redirectByRole = (role: UserRole) => {
  switch (role) {
    case "admin":
      return ROUTES.ADMIN_DASHBOARD;
    case "artist":
      return ROUTES.ARTIST_DASHBOARD;
    default:
      return ROUTES.HOME;
  }
};
