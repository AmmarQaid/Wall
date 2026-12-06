// One post = one row of the `posts` table in Supabase.
export type Post = {
  id: string;
  author_name: string;
  body: string;
  image_url: string | null; // link to the picture, or null if there is none
  created_at: string; // ISO date text, e.g. "2026-12-06T10:00:00Z"
};

// The same limit we set in the database (check constraint).
export const MAX_POST_LENGTH = 280;

// Longest name a visitor can type.
export const MAX_NAME_LENGTH = 30;

// Image rules. They match the bucket rules we set in Supabase (5 MB, images only).
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
  "image/webp": "webp",
};
