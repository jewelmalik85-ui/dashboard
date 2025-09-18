import Link from "next/link";

export default function Home() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Fashion Admin Dashboard</h1>
      <Link href="/dashboard">Go to Dashboard</Link>
    </div>
  );
}