import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 flex items-center justify-center pt-28 pb-20 px-6">
        <div className="max-w-lg text-center space-y-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-red-600">
            404 — Page Not Found
          </p>
          <h1 className="text-4xl font-bold text-foreground">
            We couldn&apos;t find that page.
          </h1>
          <p className="text-muted-foreground">
            The page you&apos;re looking for may have moved. Explore our Kenyan
            Sign Language classes online or in Nairobi below.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Button asChild className="bg-red-600 hover:bg-red-700 text-white">
              <Link href="/">Back to Home</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/ksl-courses-fees/">Courses &amp; Fees</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/online-ksl-classes/">Online KSL</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
