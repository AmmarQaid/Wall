import fs from "node:fs";
import path from "node:path";

// Left column: profile picture, name and info box.
// This part never changes while the site runs, so it is a simple server component.
export const PROFILE_NAME = "Woe_syong";

// To show your own photo, save it in the project's "public" folder with ONE of these names.
const PHOTO_FILES = ["profile.jpg", "profile.jpeg", "profile.png", "profile.webp"];

// Returns the web path of your photo (like "/profile.jpg"), or null if you haven't added one.
function findProfilePhoto(): string | null {
  const found = PHOTO_FILES.find((file) =>
    fs.existsSync(path.join(process.cwd(), "public", file)),
  );
  return found ? `/${found}` : null;
}

export default function ProfileSidebar() {
  const photo = findProfilePhoto();

  return (
    <aside className="w-full md:w-60 md:shrink-0">
      {photo ? (
        // A plain <img> is fine: it is one fixed local file.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photo}
          alt={`${PROFILE_NAME}'s profile photo`}
          className="aspect-[4/5] w-48 border border-[#ccc] object-cover md:w-full"
        />
      ) : (
        <div
          className="flex aspect-[4/5] w-48 flex-col items-center justify-center gap-2 border border-[#ccc] bg-[#d8dfea] px-3 text-center text-[#3b5998] md:w-full"
          aria-label="Profile photo placeholder"
        >
          <svg viewBox="0 0 24 24" className="h-12 w-12" fill="currentColor" aria-hidden="true">
            <path d="M9 3 7.2 5H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3H9Zm3 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
          </svg>
          <span className="text-sm font-bold">Replace with your photo</span>
          <span className="text-xs text-gray-500">Recommended: 256×320px</span>
        </div>
      )}

      <h1 className="mt-3 text-xl font-bold text-[#3b5998]">{PROFILE_NAME}</h1>
      <p className="text-sm text-gray-500">Wall</p>

      <div className="mt-4 border-b border-[#ccd0d5] bg-[#f2f2f2] px-3 py-1.5 text-xs font-bold text-gray-700">
        Information
      </div>
      <dl className="space-y-3 border border-t-0 border-[#e5e5e5] bg-white p-3 text-sm">
        <div>
          <dt className="text-xs text-gray-500">Networks</dt>
          <dd className="text-gray-900">Your network here</dd>
        </div>
        <div>
          <dt className="text-xs text-gray-500">Current City</dt>
          <dd className="text-gray-900">Your city here</dd>
        </div>
      </dl>
    </aside>
  );
}
