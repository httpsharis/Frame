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
  Sun
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";

const mainNav = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { title: "Tracker", href: "/tracker", icon: ListVideo },
  { title: "Search", href: "/search", icon: Search },
];

export function Navbar() {
  const router = useRouter()
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-hairline bg-ink">
      <div className="container mx-auto grid h-16 grid-cols-3 items-center px-4 md:px-8">
        
        {/* Left: Frame Logo */}
        <div className="flex justify-start">
          <Link href="/dashboard" className="group flex items-center space-x-3 outline-none">
            <div className="relative flex h-7 w-7 items-center justify-center border border-hairline transition-colors group-hover:border-marquee-gold/50">
              <div className="absolute left-0 top-0 h-1.5 w-1.5 border-l-2 border-t-2 border-marquee-gold" />
              <div className="absolute right-0 top-0 h-1.5 w-1.5 border-r-2 border-t-2 border-marquee-gold" />
              <div className="absolute bottom-0 left-0 h-1.5 w-1.5 border-b-2 border-l-2 border-marquee-gold" />
              <div className="absolute bottom-0 right-0 h-1.5 w-1.5 border-b-2 border-r-2 border-marquee-gold" />
              <span className="font-display text-sm font-bold text-marquee-gold">f</span>
            </div>
            <span className="font-display text-2xl font-bold tracking-wide text-bone">
              Frame
            </span>
          </Link>
        </div>

        {/* Center: Core Destinations */}
        <div className="hidden md:flex justify-center">
          <nav className="flex items-center space-x-1 rounded-lg border border-hairline bg-ink p-1 shadow-sm">
            {mainNav.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-2 rounded-md px-4 py-1.5 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-charcoal text-bone shadow-sm"
                      : "text-smoke hover:text-bone"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={isActive ? 2 : 1.5} />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Utilities & Account */}
        <div className="flex items-center justify-end space-x-5">
          
          {/* Utilities: Theme, Notifications & Settings */}
          <div className="flex items-center space-x-4 pr-4 border-r border-hairline">
            
            {/* Theme Toggle Button */}
            <button className="text-smoke transition-colors hover:text-bone">
              <Sun className="h-4 w-4" strokeWidth={1.5} />
            </button>

            {/* Notification Bell */}
            <button className="relative text-smoke transition-colors hover:text-bone">
              <Bell className="h-4 w-4" strokeWidth={1.5} />
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-marquee-gold" />
            </button>
            
            {/* Settings Link */}
            <Link href="/settings" className="text-smoke transition-colors hover:text-bone">
              <Settings className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>

          {/* Account Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className="outline-none">
              <div className="flex items-center space-x-2 rounded-md border border-hairline px-3 py-1.5 text-sm font-medium text-bone transition-colors hover:bg-charcoal">
                <User className="h-4 w-4 text-smoke" strokeWidth={1.5} />
                <ChevronDown className="h-4 w-4 text-smoke" strokeWidth={1.5} />
              </div>
            </DropdownMenuTrigger>
            
            <DropdownMenuContent 
              align="end" 
              sideOffset={12}
              className="z-50 w-48 rounded-md border border-hairline bg-charcoal p-1 text-bone shadow-lg"
            >
              <DropdownMenuItem 
              onClick={() => router.push('/profile')}
              className="flex cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm text-smoke outline-none transition-colors focus:bg-hairline focus:text-bone">
                <User className="mr-2 h-4 w-4" strokeWidth={1.5} />
                <span>Profile</span>
              </DropdownMenuItem>
              
              <DropdownMenuSeparator className="my-1 h-px bg-hairline" />
              
              <DropdownMenuItem className="flex cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm text-smoke outline-none transition-colors focus:bg-hairline focus:text-marquee-gold">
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