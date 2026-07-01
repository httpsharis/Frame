// frontend/config/navigation.tsx

import { LayoutGrid, Search, CircleUserRound } from "lucide-react";

export const siteConfig = {
  name: "Frame",
  description: "A personal movie, TV, and anime watchlist tracker.",
  mainNav: [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutGrid,
    },
    {
      title: "Search",
      href: "/search",
      icon: Search,
    },
    {
      title: "Profile",
      href: "/profile",
      icon: CircleUserRound,
    },
  ],
};