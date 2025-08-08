type Route = {
  path: string;
  name: string;
  showOnMenu?: boolean;
};

export const routes: Route[] = [
  { path: "/", name: "Home" },
  { path: "/club", name: "Join the club" },
  { path: "/contact", name: "Contact" },
];
