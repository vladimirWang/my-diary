import Link from "next/link";

export default function LoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <h1>
      login Page
      <div>
        <Link href="/dashboard">dashboard</Link>
      </div>
    </h1>
  );
}
