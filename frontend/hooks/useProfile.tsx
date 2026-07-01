"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export interface Profile {
  name: string | null;
  username: string | null;
  joinedAt: string | null;
}

export function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    let isMounted = true;

    async function fetchProfile() {
      try {
        setIsLoading(true);
        setError(null);

        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError) throw authError;
        
        // ✅ FIXED: No user = just return, don't throw
        if (!user) {
          if (isMounted) {
            setProfile(null);
            setIsLoading(false);
          }
          return;
        }

        const fallbackName = user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0] || null;
        const fallbackUsername = user.user_metadata?.username || user.email?.split('@')[0] || null;

        const { data, error: profileError } = await supabase
          .from("profiles")
          .select("name, username")
          .eq("id", user.id)
          .single();

        if (profileError) {
          const isPgrst404 = 
            profileError.code === "PGRST116" || 
            profileError.message?.includes("no rows") ||
            profileError.message?.includes("not found");
          
          if (isPgrst404) {
            if (isMounted) {
              setProfile({ 
                name: fallbackName, 
                username: fallbackUsername,
                joinedAt: user.created_at || null,
              });
              setIsLoading(false);
            }
            return;
          }
          throw profileError;
        }

        if (isMounted) {
          setProfile({
            name: data?.name || fallbackName,
            username: data?.username || fallbackUsername,
            joinedAt: user.created_at || null,
          });
        }

      } catch (err: unknown) {
        console.error("Profile Fetch Error:", err);
        
        if (isMounted) {
          if (err instanceof Error) {
            setError(err.message);
          } else if (typeof err === "object" && err !== null && "message" in err) {
            setError(String((err as { message: string }).message));
          } else {
            setError("Failed to load profile.");
          }
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  return { profile, isLoading, error };
}