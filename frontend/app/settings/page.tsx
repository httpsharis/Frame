"use client";

import { useState, useEffect } from "react";
import { User, Lock, Palette, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { useProfile } from "@/hooks/useProfile";
import { createClient } from "@/lib/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const { profile, isLoading: isProfileLoading } = useProfile();
  const supabase = createClient();

  // Form State
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Status State
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error", text: string } | null>(null);

  useEffect(() => {
    // Populate form with existing data
    if (profile) {
      setName(profile.name || "");
      setUsername(profile.username || "");
    }
    
    // Fetch email
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user?.email) setEmail(user.email);
    });
  }, [profile, supabase.auth]);

  const handleUpdateProfile = async () => {
    setIsSaving(true);
    setMessage(null);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("profiles")
        .upsert({ 
          id: user.id, 
          name, 
          username, 
          updated_at: new Date().toISOString() 
        });

      if (error) throw error;
      
      setMessage({ type: "success", text: "Profile updated successfully!" });
    } catch (err: any) {
      setMessage({ type: "error", text: err.message || "Failed to update profile." });
    } finally {
      setIsSaving(false);
    }
  };

  const handleUpdatePassword = async () => {
    setIsSaving(true);
    setMessage(null);

    if (password !== confirmPassword) {
      setMessage({ type: "error", text: "Passwords do not match." });
      setIsSaving(false);
      return;
    }

    if (password.length < 6) {
      setMessage({ type: "error", text: "Password must be at least 6 characters." });
      setIsSaving(false);
      return;
    }

    try {
      const { error } = await supabase.auth.updateUser({
        password: password
      });

      if (error) throw error;
      
      setMessage({ type: "success", text: "Password updated successfully!" });
      setPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      setMessage({ type: "error", text: err.message || "Failed to update password." });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col pt-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="mb-12 border-b border-white/10 pb-6">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50 md:text-4xl">
            Settings
          </h1>
          <p className="mt-2 text-zinc-400">Manage your account preferences and tracking settings.</p>
        </div>

        <div className="flex flex-col gap-10 md:flex-row">
          
          {/* Sidebar Navigation */}
          <aside className="flex w-full flex-col space-y-1 md:w-64 shrink-0">
            <button 
              onClick={() => { setActiveTab("profile"); setMessage(null); }}
              className={`flex items-center space-x-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                activeTab === "profile" 
                  ? "bg-zinc-800 text-zinc-50 shadow-sm border border-white/10" 
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
              }`}
            >
              <User className="h-4 w-4" strokeWidth={2} />
              <span>Profile Details</span>
            </button>
            <button 
              onClick={() => { setActiveTab("security"); setMessage(null); }}
              className={`flex items-center space-x-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                activeTab === "security" 
                  ? "bg-zinc-800 text-zinc-50 shadow-sm border border-white/10" 
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
              }`}
            >
              <Lock className="h-4 w-4" strokeWidth={2} />
              <span>Security & Password</span>
            </button>
            <button 
              onClick={() => { setActiveTab("preferences"); setMessage(null); }}
              className={`flex items-center space-x-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                activeTab === "preferences" 
                  ? "bg-zinc-800 text-zinc-50 shadow-sm border border-white/10" 
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
              }`}
            >
              <Palette className="h-4 w-4" strokeWidth={2} />
              <span>Preferences</span>
            </button>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 rounded-2xl border border-white/10 bg-zinc-950 p-6 md:p-8 shadow-xl">
            
            {/* Status Message Display */}
            {message && (
              <div className={`mb-6 flex items-center gap-3 rounded-lg border p-4 text-sm ${
                message.type === "success" 
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400" 
                  : "border-red-500/30 bg-red-500/10 text-red-400"
              }`}>
                {message.type === "success" ? <CheckCircle2 className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
                <p>{message.text}</p>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="animate-in fade-in duration-500">
                <h2 className="text-xl font-bold text-zinc-50">Profile Details</h2>
                <p className="mb-8 mt-1 text-sm text-zinc-400">Update your public name and username.</p>
                
                <div className="space-y-6 max-w-md">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-bold tracking-wider text-zinc-500 uppercase">Full Name</label>
                    {isProfileLoading ? <Skeleton className="h-10 w-full bg-zinc-900" /> : (
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-zinc-900 px-4 py-2.5 text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 focus:outline-none transition-all"
                        placeholder="e.g. Christopher Nolan"
                      />
                    )}
                  </div>

                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-bold tracking-wider text-zinc-500 uppercase">Username</label>
                    {isProfileLoading ? <Skeleton className="h-10 w-full bg-zinc-900" /> : (
                      <input 
                        type="text" 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-zinc-900 px-4 py-2.5 text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 focus:outline-none transition-all"
                        placeholder="e.g. cinephile99"
                      />
                    )}
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-bold tracking-wider text-zinc-500 uppercase flex justify-between">
                      <span>Email Address</span>
                      <span className="text-zinc-600 font-medium">Read Only</span>
                    </label>
                    {isProfileLoading || !email ? <Skeleton className="h-10 w-full bg-zinc-900" /> : (
                      <input 
                        type="email" 
                        disabled
                        value={email}
                        className="w-full rounded-lg border border-white/5 bg-zinc-900/50 px-4 py-2.5 text-zinc-500 cursor-not-allowed"
                      />
                    )}
                  </div>

                  <div className="pt-4">
                    <button 
                      onClick={handleUpdateProfile}
                      disabled={isSaving || isProfileLoading}
                      className="flex items-center justify-center space-x-2 rounded-lg bg-zinc-100 px-6 py-2.5 text-sm font-bold text-zinc-900 transition-all hover:bg-white hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                    >
                      {isSaving && <Loader2 className="h-4 w-4 animate-spin" />}
                      <span>Save Changes</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <div className="animate-in fade-in duration-500">
                <h2 className="text-xl font-bold text-zinc-50">Security</h2>
                <p className="mb-8 mt-1 text-sm text-zinc-400">Ensure your account uses a strong, secure password.</p>
                
                <div className="space-y-6 max-w-md">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-bold tracking-wider text-zinc-500 uppercase">New Password</label>
                    <input 
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-4 py-2.5 text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 focus:outline-none transition-all"
                    />
                  </div>

                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-bold tracking-wider text-zinc-500 uppercase">Confirm Password</label>
                    <input 
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      className="w-full rounded-lg border border-white/10 bg-zinc-900 px-4 py-2.5 text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 focus:outline-none transition-all"
                    />
                  </div>

                  <div className="pt-4">
                    <button 
                      onClick={handleUpdatePassword}
                      disabled={isSaving || !password}
                      className="flex items-center justify-center space-x-2 rounded-lg bg-zinc-100 px-6 py-2.5 text-sm font-bold text-zinc-900 transition-all hover:bg-white hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                    >
                      {isSaving && <Loader2 className="h-4 w-4 animate-spin" />}
                      <span>Update Password</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Preferences Tab */}
            {activeTab === "preferences" && (
              <div className="animate-in fade-in duration-500">
                <h2 className="text-xl font-bold text-zinc-50">Preferences</h2>
                <p className="mb-8 mt-1 text-sm text-zinc-400">Customize your Frame experience.</p>
                
                <div className="space-y-8 max-w-lg">
                  {/* Theme Locked to Dark Mode */}
                  <div className="rounded-xl border border-white/5 bg-zinc-900/50 p-5">
                    <h3 className="text-sm font-semibold text-zinc-200">Interface Theme</h3>
                    <p className="mt-1 text-sm text-zinc-500">Frame is strictly optimized for a cinematic dark mode experience.</p>
                    <div className="mt-4 flex items-center space-x-2">
                      <div className="flex items-center space-x-3 rounded-lg border border-amber-500/20 bg-amber-950/20 px-4 py-2 shadow-inner">
                        <div className="h-3 w-3 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]" />
                        <span className="text-sm font-medium text-amber-500">Premiere Night (Dark)</span>
                      </div>
                    </div>
                  </div>

                  <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                  {/* Danger Zone */}
                  <div className="rounded-xl border border-red-500/20 bg-red-950/10 p-5">
                    <h3 className="text-sm font-semibold text-red-500">Danger Zone</h3>
                    <p className="mt-1 text-sm text-zinc-500">Permanently delete your account and all tracker data.</p>
                    <button className="mt-4 rounded-lg border border-red-900/50 bg-red-950/30 px-6 py-2.5 text-sm font-medium text-red-500 transition-colors hover:bg-red-900/50 hover:text-red-400">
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