import Header from "@/components/dashboard/header";

export default function Home() {
  return (
    <main className="min-h-screen bg-orange-50/40">
      <Header />

      <div className="mx-auto max-w-7xl px-5 py-8">
        <h2 className="text-2xl font-bold text-gray-900">
          Welcome to Your Dashboard 👋
        </h2>

        <p className="mt-2 text-gray-500">
          Manage your daily market expenses easily.
        </p>
      </div>
    </main>
  );
}