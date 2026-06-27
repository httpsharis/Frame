import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  // We use the non-null assertion (!) because Next.js will fail at build 
  // if these environment variables are missing anyway.
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}