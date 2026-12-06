"use client";

import { useRef, useState } from "react";
import {
  ALLOWED_IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  MAX_NAME_LENGTH,
  MAX_POST_LENGTH,
} from "@/types/post";

type PostFormProps = {
  // It answers true if the post was saved, false if something went wrong.
  onShare: (author: string, body: string, image: File | null) => Promise<boolean>;
};

export default function PostForm({ onShare }: PostFormProps) {
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [sharing, setSharing] = useState(false); // true while the post is being saved
  const fileInput = useRef<HTMLInputElement>(null);

  const remaining = MAX_POST_LENGTH - message.length;
  const canShare = author.trim().length > 0 && message.trim().length > 0 && !sharing;

  function clearImage() {
    setImage(null);
    if (fileInput.current) fileInput.current.value = ""; // reset the file picker
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setImageError(null);
    if (!file) return clearImage();

    if (!(file.type in ALLOWED_IMAGE_TYPES)) {
      setImageError("Please choose a JPG, PNG, GIF or WebP image.");
      return clearImage();
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setImageError("That image is too big. The limit is 5 MB.");
      return clearImage();
    }
    setImage(file);
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault(); // stop the browser from reloading the page
    if (!canShare) return;

    setSharing(true);
    const saved = await onShare(author.trim(), message.trim(), image);
    setSharing(false);

    // Clear message and image only if it was saved, so a failed post is not lost.
    // The name stays for the next post.
    if (saved) {
      setMessage("");
      clearImage();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="border border-[#ccd0d5] bg-[#f7f7f7] p-3">
      <input
        type="text"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        maxLength={MAX_NAME_LENGTH}
        placeholder="Your name"
        aria-label="Your name"
        className="mb-2 w-full border border-[#bdc7d8] bg-white p-2 text-sm outline-none focus:border-[#3b5998]"
      />

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        maxLength={MAX_POST_LENGTH} // the browser stops typing at 280
        placeholder="Write something on the wall..."
        aria-label="Your message"
        rows={3}
        className="w-full resize-none border border-[#bdc7d8] bg-white p-2 text-sm outline-none focus:border-[#3b5998]"
      />

      {/* Photo picker (optional) */}
      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-600">
        <label className="cursor-pointer border border-[#bdc7d8] bg-white px-2 py-1 font-bold text-[#3b5998] hover:bg-[#eef1f7]">
          Add photo
          <input
            ref={fileInput}
            type="file"
            accept={Object.keys(ALLOWED_IMAGE_TYPES).join(",")}
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
        {image ? (
          <>
            <span className="max-w-[12rem] truncate">{image.name}</span>
            <button
              type="button"
              onClick={clearImage}
              className="text-red-600 underline"
            >
              Remove
            </button>
          </>
        ) : (
          <span>JPG, PNG, GIF or WebP, up to 5 MB (optional)</span>
        )}
      </div>
      {imageError && (
        <p role="alert" className="mt-1 text-xs text-red-600">
          {imageError}
        </p>
      )}

      <div className="mt-2 flex items-center justify-between">
        <span
          className={`text-xs ${remaining <= 20 ? "text-red-600" : "text-gray-500"}`}
        >
          {remaining} characters remaining
        </span>

        <button
          type="submit"
          disabled={!canShare}
          className="border border-[#29447e] bg-[#5b74a8] px-4 py-1 text-sm font-bold text-white hover:bg-[#4a6299] disabled:cursor-not-allowed disabled:border-gray-300 disabled:bg-gray-300"
        >
          {sharing ? "Sharing..." : "Share"}
        </button>
      </div>
    </form>
  );
}
