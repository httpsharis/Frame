"use client";

import { useState } from "react";
import { User, Lock, Bell, Palette } from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <main className="flex min-h-screen flex-col bg-ink pt-12 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="mb-12 border-b border-hairline pb-6">
          <h1 className="font-display text-3xl font-bold tracking-wide text-bone md:text-4xl">
            Settings
          </h1>
          <p className="mt-2 text-smoke">Manage your account preferences and tracking settings.</p>
        </div>

        <div className="flex flex-col gap-10 md:flex-row">
          
          {/* Sidebar Navigation */}
          <aside className="flex w-full flex-col space-y-1 md:w-64">
            <button 
              onClick={() => setActiveTab("profile")}
              className={`flex items-center space-x-3 rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                activeTab === "profile" ? "bg-charcoal text-bone" : "text-smoke hover:bg-charcoal/50 hover:text-bone"
              }`}
            >
              <User className="h-4 w-4" strokeWidth={1.5} />
              <span>Profile Details</span>
            </button>
            <button 
              onClick={() => setActiveTab("security")}
              className={`flex items-center space-x-3 rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                activeTab === "security" ? "bg-charcoal text-bone" : "text-smoke hover:bg-charcoal/50 hover:text-bone"
              }`}
            >
              <Lock className="h-4 w-4" strokeWidth={1.5} />
              <span>Security & Password</span>
            </button>
            <button 
              onClick={() => setActiveTab("preferences")}
              className={`flex items-center space-x-3 rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                activeTab === "preferences" ? "bg-charcoal text-bone" : "text-smoke hover:bg-charcoal/50 hover:text-bone"
              }`}
            >
              <Palette className="h-4 w-4" strokeWidth={1.5} />
              <span>Preferences</span>
            </button>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 rounded-lg border border-hairline bg-charcoal p-6 md:p-8">
            
            {activeTab === "profile" && (
              <div className="animate-in fade-in duration-500">
                <h2 className="font-display text-xl font-bold text-bone">Profile Details</h2>
                <p className="mb-6 mt-1 text-sm text-smoke">Update your public username and email address.</p>
                
                <div className="space-y-6">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-bold tracking-wider text-smoke uppercase">Username</label>
                    <input 
                      type="text" 
                      defaultValue="CinematicUser"
                      className="w-full border-b border-hairline bg-transparent pb-2 text-bone placeholder:text-smoke focus:border-steel focus:outline-none"
                    />
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-bold tracking-wider text-smoke uppercase">Email Address</label>
                    <input 
                      type="email" 
                      defaultValue="hello@example.com"
                      className="w-full border-b border-hairline bg-transparent pb-2 text-bone placeholder:text-smoke focus:border-steel focus:outline-none"
                    />
                  </div>

                  <div className="pt-4">
                    <button className="rounded-md bg-bone px-6 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-white">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="animate-in fade-in duration-500">
                <h2 className="font-display text-xl font-bold text-bone">Security</h2>
                <p className="mb-6 mt-1 text-sm text-smoke">Ensure your account uses a strong, secure password.</p>
                
                <div className="space-y-6">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-bold tracking-wider text-smoke uppercase">Current Password</label>
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      className="w-full border-b border-hairline bg-transparent pb-2 text-bone placeholder:text-smoke focus:border-steel focus:outline-none"
                    />
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-bold tracking-wider text-smoke uppercase">New Password</label>
                    <input 
                      type="password" 
                      placeholder="Enter new password"
                      className="w-full border-b border-hairline bg-transparent pb-2 text-bone placeholder:text-smoke focus:border-steel focus:outline-none"
                    />
                  </div>

                  <div className="pt-4">
                    <button className="rounded-md bg-bone px-6 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-white">
                      Update Password
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "preferences" && (
              <div className="animate-in fade-in duration-500">
                <h2 className="font-display text-xl font-bold text-bone">Preferences</h2>
                <p className="mb-6 mt-1 text-sm text-smoke">Customize your Frame experience.</p>
                
                <div className="space-y-8">
                  {/* Theme Locked to Dark Mode */}
                  <div>
                    <h3 className="text-sm font-medium text-bone">Interface Theme</h3>
                    <p className="text-xs text-smoke">Frame is strictly optimized for a cinematic dark mode experience.</p>
                    <div className="mt-3 flex items-center space-x-2">
                      <div className="flex items-center space-x-2 rounded-md border border-hairline bg-ink px-4 py-2">
                        <div className="h-3 w-3 rounded-full bg-marquee-gold" />
                        <span className="text-sm text-bone">Premiere Night (Dark)</span>
                      </div>
                    </div>
                  </div>

                  <div className="h-px w-full bg-hairline" />

                  {/* Danger Zone */}
                  <div>
                    <h3 className="text-sm font-medium text-red-500">Danger Zone</h3>
                    <p className="text-xs text-smoke">Permanently delete your account and all tracker data.</p>
                    <button className="mt-3 rounded-md border border-red-900/50 bg-red-950/20 px-6 py-2.5 text-sm font-medium text-red-500 transition-colors hover:bg-red-950/40">
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </main>
  );
}