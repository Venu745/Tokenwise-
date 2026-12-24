import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  console.log("Supabase URL:", url);
  console.log("Supabase key loaded:", !!key);

  if (!url || !url.startsWith("https://")) {
    throw new Error("Invalid Supabase project URL");
  }

  if (!key) {
    throw new Error("Supabase publishable key is missing");
  }

  return createBrowserClient(url, key);
}  