import ProfileSidebar from "@/components/ProfileSidebar";
import Wall from "@/components/Wall";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#e9ebee]">
      {/* Blue top bar */}
      <header className="bg-[#3b5998] px-4 py-2 shadow">
        <span className="text-xl font-bold lowercase text-white">wall</span>
      </header>

      {/* Stacks on phones, two columns from the md breakpoint up */}
      <main className="mx-auto mt-4 flex max-w-4xl flex-col gap-6 bg-white p-4 md:flex-row">
        <ProfileSidebar />
        <Wall />
      </main>
    </div>
  );
}
