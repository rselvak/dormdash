import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "CampusDash Privacy Policy",
};

const effectiveDate = "December 23, 2026";

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        CampusDash
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-muted">Effective date: {effectiveDate}</p>

      <div className="mt-8 space-y-8 text-sm leading-7 text-foreground">
        <section>
          <h2 className="text-xl font-semibold">About this policy</h2>
          <p className="mt-3">
            This Privacy Policy explains how CampusDash Admin (&quot;CampusDash,&quot;
            &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects, uses, shares,
            and protects information when you use CampusDash, including its website,
            account features, event tools, and email notifications.
          </p>
          <p className="mt-3">
            By using CampusDash, you acknowledge this policy. If you do not agree
            with it, please do not use the service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Information we collect</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Account information:</strong> parent names, email addresses,
              phone numbers, and authentication information.
            </li>
            <li>
              <strong>Student and family information:</strong> student names,
              college email addresses, colleges, dorms, academic year, majors, and
              optional phone numbers provided during registration.
            </li>
            <li>
              <strong>Event information:</strong> events, trip details,
              participation, offers, cancellations, and calendar or notification
              preferences.
            </li>
            <li>
              <strong>Verification information:</strong> college-email verification
              status, timestamps, and short-lived verification tokens. Verification
              tokens are stored in a protected form and expire.
            </li>
            <li>
              <strong>Technical information:</strong> information needed to operate,
              secure, and troubleshoot the service, such as authentication events,
              browser requests, and error logs.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold">How we use information</h2>
          <p className="mt-3">We use information to:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>create and secure accounts;</li>
            <li>verify a student&apos;s college email when required;</li>
            <li>create, search, join, manage, and communicate about events;</li>
            <li>send account, event, and verification emails;</li>
            <li>prevent abuse, protect users, and enforce our terms; and</li>
            <li>maintain, improve, and troubleshoot CampusDash.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold">How information is shared</h2>
          <p className="mt-3">
            We do not sell your personal information. Information may be shared as
            needed to provide the service:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              with other CampusDash users when you participate in an event or
              provide information that is part of a shared event;
            </li>
            <li>
              with service providers that support CampusDash, including Clerk for
              authentication, Neon for database hosting, Vercel for application
              hosting, and Brevo for transactional email delivery;
            </li>
            <li>when you direct us to share it or give us permission; and</li>
            <li>
              when required to comply with law, protect rights and safety, or
              investigate fraud, abuse, or security incidents.
            </li>
          </ul>
          <p className="mt-3">
            Service providers may process information only as needed to provide
            their services to CampusDash and under their own privacy terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Retention and security</h2>
          <p className="mt-3">
            We retain information for as long as needed to operate the service,
            provide records and notifications, resolve disputes, meet legal
            obligations, and protect CampusDash. We use access controls and
            security measures appropriate to the information we handle, but no
            online service can guarantee absolute security.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Your choices and requests</h2>
          <p className="mt-3">
            You may review or update profile information through CampusDash. To ask
            about access, correction, deletion, or other privacy requests, contact
            us at{" "}
            <a className="font-medium text-accent underline-offset-4 hover:underline" href="mailto:support@campusdash.org">
              support@campusdash.org
            </a>
            . We may need to verify your identity before completing a request.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Children and students</h2>
          <p className="mt-3">
            CampusDash is designed for parents and families coordinating college
            trips and related plans. Parents or guardians are responsible for
            providing information about students and for ensuring that their use of
            the service is appropriate for the student&apos;s age and circumstances.
            Contact us if you believe information was provided improperly or needs
            to be removed.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Changes to this policy</h2>
          <p className="mt-3">
            We may update this policy as CampusDash changes. We will post the
            updated policy on this page and change the effective date. Continued
            use after an update means the updated policy applies to your use of the
            service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-3">
            CampusDash Admin
            <br />
            <a className="font-medium text-accent underline-offset-4 hover:underline" href="mailto:support@campusdash.org">
              support@campusdash.org
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}
