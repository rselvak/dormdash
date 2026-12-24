import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with your CampusDash account and events.",
};

export default function SupportPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        CampusDash
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        Support
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
        CampusDash Admin is here to help with account access, registration,
        college-email verification, events, and notification issues.
      </p>

      <section className="mt-8 rounded-2xl border border-border bg-card p-5 sm:p-7">
        <h2 className="text-xl font-semibold">Contact CampusDash Admin</h2>
        <p className="mt-3 text-sm leading-6 text-muted">
          Email us with the subject of your issue and the email address connected
          to your account. Please do not include passwords or other sensitive
          information.
        </p>
        <a
          className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          href="mailto:support@campusdash.org"
        >
          Email support@campusdash.org
        </a>
      </section>

      <section className="mt-8 space-y-5 text-sm leading-7">
        <div>
          <h2 className="text-lg font-semibold">Account or sign-in trouble</h2>
          <p className="mt-2 text-muted">
            Tell us what happened, which email you use to sign in, and the page or
            action where you saw the problem.
          </p>
        </div>
        <div>
          <h2 className="text-lg font-semibold">College-email verification</h2>
          <p className="mt-2 text-muted">
            Include the student&apos;s college and whether the verification email
            arrived, expired, or showed an error. Never send a password or a
            verification code in a support email.
          </p>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Event or safety concern</h2>
          <p className="mt-2 text-muted">
            Contact us with the event name and a description of the concern. For
            an immediate safety issue or emergency, contact local emergency
            services first.
          </p>
        </div>
      </section>
    </main>
  );
}
