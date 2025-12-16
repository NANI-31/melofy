export interface NavItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
  role?: "user" | "artist" | "admin";
}
