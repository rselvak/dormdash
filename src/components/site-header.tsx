"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Show, UserButton } from "@clerk/nextjs";

import { siteConfig } from "@/lib/site";
import { EventNotifications } from "@/components/event-notifications";

function ProfileIcon() {
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>;
}

export function SiteHeader() {
  const pathname = usePathname();
  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-3 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Image
            src="/branding/campusdash-logo.png"
            alt=""
            width={40}
            height={40}
            className="size-9 rounded-lg object-contain"
            aria-hidden="true"
          />
          <span className="font-display text-base font-extrabold tracking-tight">campusdash</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          <Link href="/" className={`rounded-full px-3 py-2 transition-colors ${isActive("/") ? "bg-accent text-accent-foreground" : "text-muted hover:bg-accent/10 hover:text-accent"}`}>
            Home
          </Link>
          <Link href="/my-events" className={`rounded-full px-3 py-2 transition-colors ${isActive("/my-events") ? "bg-accent text-accent-foreground" : "text-muted hover:bg-accent/10 hover:text-accent"}`}>My Events</Link>
          <Link href="/dashboard" className={`rounded-full px-3 py-2 transition-colors ${isActive("/dashboard") ? "bg-accent text-accent-foreground" : "text-muted hover:bg-accent/10 hover:text-accent"}`}>
            Search
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Show when="signed-out">
            <Link
              href="/sign-in"
              className={`inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors ${isActive("/sign-in") ? "bg-accent text-accent-foreground" : "text-muted hover:bg-accent/10 hover:text-accent"}`}
            >
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className={`font-display inline-flex h-10 items-center rounded-full px-4 text-sm font-extrabold transition-colors ${isActive("/sign-up") ? "bg-accent text-accent-foreground" : "text-muted hover:bg-accent/10 hover:text-accent"}`}
            >
              Sign up
            </Link>
          </Show>
          <Show when="signed-in">
            <EventNotifications />
            <UserButton appearance={{ elements: { avatarBox: "size-9" } }}>
              <UserButton.MenuItems>
                <UserButton.Link label="My Profile" labelIcon={<ProfileIcon />} href="/profile" />
              </UserButton.MenuItems>
            </UserButton>
          </Show>
        </div>
      </div>
      <nav aria-label="Mobile navigation" className="flex justify-center gap-2 border-t border-border px-4 py-2 text-sm md:hidden">
        <Link href="/" className={`rounded-full px-3 py-2 transition-colors ${isActive("/") ? "bg-accent text-accent-foreground" : "text-muted hover:bg-accent/10 hover:text-accent"}`}>Home</Link>
        <Link href="/my-events" className={`rounded-full px-3 py-2 transition-colors ${isActive("/my-events") ? "bg-accent text-accent-foreground" : "text-muted hover:bg-accent/10 hover:text-accent"}`}>My Events</Link>
        <Link href="/dashboard" className={`rounded-full px-3 py-2 transition-colors ${isActive("/dashboard") ? "bg-accent text-accent-foreground" : "text-muted hover:bg-accent/10 hover:text-accent"}`}>Search</Link>
      </nav>
    </header>
  );
}
