import Link from "next/link";
import SeoHead from "@/components/SeoHead";

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Usama Jawad"
        description="The page you requested does not exist."
        path="/404"
        noIndex
      />
      <main className="w-full min-h-screen font-bodyFont bg-bodyColor text-textLight flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">404 — Page Not Found</h1>
          <p className="text-textDark mb-6">
            This URL is not part of Usama Jawad&apos;s full stack portfolio.
          </p>
          <Link href="/" className="text-textGreen hover:underline">
            Back to home
          </Link>
        </div>
      </main>
    </>
  );
}
