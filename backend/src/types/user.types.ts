import { User as SupabaseUser } from '@supabase/supabase-js';

// We borrow the exact user shape from Supabase
export type User = SupabaseUser;