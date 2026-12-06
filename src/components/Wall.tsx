"use client";

import { useCallback, useEffect, useState } from "react";
import { ALLOWED_IMAGE_TYPES, type Post } from "@/types/post";
import { supabase } from "@/lib/supabase";
import PostForm from "./PostForm";
import PostCard from "./PostCard";

export default function Wall() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loaded, setLoaded] = useState(false); // false until the first fetch finishes
  const [error, setError] = useState<string | null>(null);

  // Adds a post at the top, unless it is already in the list.
  // (Our own post can arrive twice: from the save and from the live feed.)
  const addPost = useCallback((newPost: Post) => {
    setPosts((current) =>
      current.some((post) => post.id === newPost.id) ? current : [newPost, ...current],
    );
  }, []);

  // Runs once when the page opens: load the 50 newest posts and start listening.
  useEffect(() => {
    async function loadPosts() {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false }) // newest first
        .limit(50);

      if (error) {
        setError("Could not load posts. Please refresh and try again.");
      } else {
        // Keep any live post that arrived while we were loading.
        setPosts((current) => {
          const loadedPosts = data as Post[];
          const liveOnly = current.filter((p) => !loadedPosts.some((l) => l.id === p.id));
          return [...liveOnly, ...loadedPosts];
        });
      }
      setLoaded(true);
    }

    loadPosts();

    // Listen for new posts from ANY visitor and add them live.
    const channel = supabase
      .channel("posts-feed")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "posts" },
        (payload) => addPost(payload.new as Post),
      )
      .subscribe();

    // When the page closes, stop listening.
    return () => {
      supabase.removeChannel(channel);
    };
  }, [addPost]);

  // Called when the visitor clicks Share. Returns true if the post was saved.
  async function handleShare(
    author: string,
    body: string,
    image: File | null,
  ): Promise<boolean> {
    setError(null);

    // Step 1 (only if there is a photo): upload it to the "wall-images" bucket.
    let imageUrl: string | null = null;
    if (image) {
      // A random file name, so two people uploading "photo.jpg" never clash.
      const extension = ALLOWED_IMAGE_TYPES[image.type];
      const path = `${crypto.randomUUID()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from("wall-images")
        .upload(path, image, { contentType: image.type });

      if (uploadError) {
        setError("Could not upload your photo. Please try again.");
        return false;
      }
      imageUrl = supabase.storage.from("wall-images").getPublicUrl(path).data.publicUrl;
    }

    // Step 2: save the post (with the photo link, if any).
    const { data, error } = await supabase
      .from("posts")
      .insert({ author_name: author, body, image_url: imageUrl })
      .select()
      .single(); // give us back the saved row (with its id and time)

    if (error) {
      setError("Could not share your post. Please try again.");
      return false;
    }

    addPost(data as Post); // show it at the top
    return true;
  }

  return (
    <section className="min-w-0 flex-1">
      <PostForm onShare={handleShare} />

      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {!loaded ? (
        <p className="py-8 text-center text-sm text-gray-500">Loading posts...</p>
      ) : posts.length === 0 ? (
        <p className="py-8 text-center text-sm text-gray-500">
          No posts yet. Be the first to share something!
        </p>
      ) : (
        <ul className="mt-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </ul>
      )}
    </section>
  );
}
