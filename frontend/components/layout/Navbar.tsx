"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Search, 
  LayoutGrid, 
  User, 
  LogOut, 
  ChevronDown, 
  ListVideo, 
  Bell, 
  Settings,
  Sun,
  Moon
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useTheme } from "next-themes";

const mainNav = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { title: "Tracker", href: "/tracker", icon: ListVideo },
  { title: "Search", href: "/search", icon: Search },
];

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();
  const { theme, setTheme } = useTheme();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/auth/login");
    router.refresh(); // Force a refresh to clear state and re-run middleware
  };

  if (pathname.startsWith("/auth")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-zinc-950/80 backdrop-blur-md">
      <div className="container mx-auto grid h-16 grid-cols-3 items-center px-4 md:px-8">
        
        {/* Left: Frame Logo */}
        <div className="flex justify-start">
          <Link href="/dashboard" className="group flex items-center space-x-3 outline-none">
            <div className="relative flex h-7 w-7 items-center justify-center border border-white/20 transition-colors group-hover:border-amber-500/50 rounded-sm">
              <div className="absolute left-0 top-0 h-1.5 w-1.5 border-l-2 border-t-2 border-amber-400 transition-colors group-hover:border-amber-300" />
              <div className="absolute right-0 top-0 h-1.5 w-1.5 border-r-2 border-t-2 border-amber-400 transition-colors group-hover:border-amber-300" />
              <div className="absolute bottom-0 left-0 h-1.5 w-1.5 border-b-2 border-l-2 border-amber-400 transition-colors group-hover:border-amber-300" />
              <div className="absolute bottom-0 right-0 h-1.5 w-1.5 border-b-2 border-r-2 border-amber-400 transition-colors group-hover:border-amber-300" />
              <span className="text-sm font-bold text-amber-400 group-hover:text-amber-300">f</span>
            </div>
            <span className="text-2xl font-bold tracking-wide text-zinc-50 transition-colors group-hover:text-white">
              Frame
            </span>
          </Link>
        </div>

        {/* Center: Core Destinations */}
        <div className="hidden md:flex justify-center">
          <nav className="flex items-center space-x-1 rounded-lg border border-white/5 bg-zinc-900/50 p-1 shadow-inner backdrop-blur-sm">
            {mainNav.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-2 rounded-md px-4 py-1.5 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-zinc-800 text-zinc-50 shadow-sm border border-white/5"
                      : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-amber-400' : ''}`} strokeWidth={isActive ? 2 : 1.5} />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Utilities & Account */}
        <div className="flex items-center justify-end space-x-5">
          
          {/* Utilities: Theme, Notifications & Settings */}
          <div className="flex items-center space-x-4 pr-4 border-r border-white/10">
            
            {/* Theme Toggle Button */}
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="text-zinc-400 transition-colors hover:text-amber-400"
            >
              <Sun className="h-4 w-4 hidden dark:block" strokeWidth={1.5} />
              <Moon className="h-4 w-4 block dark:hidden" strokeWidth={1.5} />
            </button>

            {/* Notification Bell */}
            <button className="relative text-zinc-400 transition-colors hover:text-amber-400">
              <Bell className="h-4 w-4" strokeWidth={1.5} />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
            </button>
            
            {/* Settings Link */}
            <Link href="/settings" className="text-zinc-400 transition-colors hover:text-amber-400">
              <Settings className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>

          {/* Account Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className="outline-none">
              <div className="flex items-center space-x-2 rounded-lg border border-white/10 bg-zinc-900/50 px-3 py-1.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:bg-zinc-800">
                <User className="h-4 w-4 text-zinc-400" strokeWidth={1.5} />
                <ChevronDown className="h-3 w-3 text-zinc-500" strokeWidth={2} />
              </div>
            </DropdownMenuTrigger>
            
            <DropdownMenuContent 
              align="end" 
              sideOffset={12}
              className="z-50 w-48 rounded-xl border border-white/10 bg-zinc-950/95 p-1 text-zinc-100 shadow-xl backdrop-blur-xl"
            >
              <DropdownMenuItem 
              onClick={() => router.push('/profile')}
              className="flex cursor-pointer items-center rounded-lg px-2 py-2 text-sm text-zinc-400 outline-none transition-colors focus:bg-zinc-800 focus:text-zinc-50">
                <User className="mr-2 h-4 w-4" strokeWidth={1.5} />
                <span>Profile</span>
              </DropdownMenuItem>
              
              <DropdownMenuSeparator className="my-1 h-px bg-white/10" />
              
              <DropdownMenuItem 
                onClick={handleLogout}
                className="flex cursor-pointer items-center rounded-lg px-2 py-2 text-sm text-red-400 outline-none transition-colors focus:bg-red-500/10 focus:text-red-300"
              >
                <LogOut className="mr-2 h-4 w-4" strokeWidth={1.5} />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

        </div>
      </div>
    </header>
  );
}