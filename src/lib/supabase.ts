import { createClient } from "@supabase/supabase-js";

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
export const SUPABASE_BUCKET =
  process.env.NEXT_PUBLIC_SUPABASE_BUCKET ?? "gallery-app-collection";

const publishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const supabaseUrl = SUPABASE_URL?.replace(/\/+$/, "");

/** Server/client Supabase client. Null when env vars are not configured. */
export const supabase =
  supabaseUrl && publishableKey
    ? createClient(supabaseUrl, publishableKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;

/** Build a public URL for an object inside the gallery bucket. */
export function storagePublicUrl(objectPath: string): string | undefined {
  if (!supabaseUrl) return undefined;

  if (supabase) {
    const { data } = supabase.storage
      .from(SUPABASE_BUCKET)
      .getPublicUrl(objectPath);
    return data.publicUrl;
  }

  const cleanPath = objectPath.replace(/^\/+/, "");
  return `${supabaseUrl}/storage/v1/object/public/${SUPABASE_BUCKET}/${cleanPath}`;
}