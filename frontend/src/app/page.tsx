import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold">Task Manager</h1>
        <Link
          href="/login"
          className="inline-block bg-black text-white px-4 py-2"
        >
          Go to Login
        </Link>
      </div>
    </main>
  );
}
