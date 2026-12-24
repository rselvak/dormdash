import { siteConfig } from "@/lib/site";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </p>
          <p className="mt-1 text-xs">
            Connecting college families, one trip at a time.
          </p>
        </div>
        <nav aria-label="Legal and support" className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
          <Link href="/privacy" className="underline-offset-4 hover:text-foreground hover:underline">
            Privacy Policy
          </Link>
          <Link href="/terms" className="underline-offset-4 hover:text-foreground hover:underline">
            Terms of Service
          </Link>
          <Link href="/support" className="underline-offset-4 hover:text-foreground hover:underline">
            Support
          </Link>
        </nav>
      </div>
    </footer>
  );
}
