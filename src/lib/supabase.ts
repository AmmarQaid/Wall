import { createClient } from "@supabase/supabase-js";

// These two values come from .env.local (and from Vercel when we deploy).
// Both are PUBLIC values. The secret/service_role key must never be used here.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Missing Supabase settings. Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local",
  );
}

// One shared connection to our database.
export const supabase = createClient(supabaseUrl, supabaseKey);
