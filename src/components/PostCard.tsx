import type { Post } from "@/types/post";
import TimeAgo from "./TimeAgo";

// One message in the feed.
export default function PostCard({ post }: { post: Post }) {
  return (
    <li className="border-b border-[#e5e5e5] py-3">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-bold text-[#3b5998]">{post.author_name}</span>
        <span className="shrink-0 text-xs text-gray-400"><TimeAgo date={post.created_at} /></span>
      </div>
      {/* break-words stops very long words from breaking the layout */}
      <p className="mt-1 whitespace-pre-wrap break-words text-sm text-gray-900">
        {post.body}
      </p>
      {post.image_url && (
        // A plain <img> is fine here: the picture is already stored at its final size.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.image_url}
          alt={`Photo shared by ${post.author_name}`}
          loading="lazy"
          className="mt-2 max-h-80 max-w-full border border-[#e5e5e5]"
        />
      )}
    </li>
  );
}
