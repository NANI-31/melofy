import { Navigate } from "react-router-dom";
import { useAppSelector } from "@/app/hooks";
import { ROUTES } from "./routePaths";
import type { UserRole } from "@/modules/auth/auth.types";
import type { JSX } from "react";

interface Props {
  children: JSX.Element;
  allowedRoles: UserRole[];
}

const RoleRoute = ({ children, allowedRoles }: Props) => {
  const user = useAppSelector((s) => s.auth.user);

  if (!user) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return children;
};

export default RoleRoute;
