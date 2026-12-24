import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "CampusDash Terms of Service",
};

const effectiveDate = "December 23, 2026";

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        CampusDash
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        Terms of Service
      </h1>
      <p className="mt-3 text-sm text-muted">Effective date: {effectiveDate}</p>

      <div className="mt-8 space-y-8 text-sm leading-7 text-foreground">
        <section>
          <h2 className="text-xl font-semibold">Agreement</h2>
          <p className="mt-3">
            These Terms of Service (&quot;Terms&quot;) are an agreement between you
            and CampusDash Admin (&quot;CampusDash,&quot; &quot;we,&quot; &quot;us,&quot;
            or &quot;our&quot;). They govern your use of CampusDash, including its
            website, accounts, event tools, and related communications. By creating
            an account or using the service, you agree to these Terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Eligibility and accounts</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>You must provide accurate information and keep it up to date.</li>
            <li>
              You are responsible for protecting your login credentials and for
              activity under your account.
            </li>
            <li>
              Parents or guardians are responsible for information they provide
              about students and for their family&apos;s use of CampusDash.
            </li>
            <li>
              We may require college-email verification for student information or
              account features.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Using CampusDash</h2>
          <p className="mt-3">
            CampusDash helps families coordinate college trips, shared rides,
            package deliveries, and related events. CampusDash is a coordination
            tool, not a transportation provider, travel agent, school, or safety
            service. You are responsible for evaluating events, participants,
            transportation, locations, timing, and any other arrangements before
            participating.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Acceptable use</h2>
          <p className="mt-3">You may not:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>provide false, misleading, or impersonating information;</li>
            <li>harass, threaten, discriminate against, or endanger another person;</li>
            <li>use CampusDash for unlawful, fraudulent, or abusive purposes;</li>
            <li>
              publish content that violates another person&apos;s rights or privacy;
            </li>
            <li>attempt to access another account or interfere with the service; or</li>
            <li>send spam, malware, or unauthorized commercial communications.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Events and user content</h2>
          <p className="mt-3">
            You are responsible for events and other information you submit. You
            grant CampusDash permission to host, display, and process that content
            as needed to provide the service. You must have the rights and
            permissions needed to submit it. We may remove content or restrict
            access when we believe it violates these Terms, creates a safety or
            security concern, or exposes CampusDash or another person to risk.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Safety and no guarantee</h2>
          <p className="mt-3">
            You participate in events and transportation arrangements at your own
            judgment and risk. CampusDash does not screen, supervise, insure, or
            guarantee the identity, conduct, availability, safety, legality, or
            quality of any user, event, ride, delivery, or arrangement. Always use
            appropriate care and contact emergency services for an emergency.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Communications</h2>
          <p className="mt-3">
            We may send account, verification, event, cancellation, and other
            service-related messages. You may contact support about account or
            service issues at{" "}
            <a className="font-medium text-accent underline-offset-4 hover:underline" href="mailto:support@campusdash.org">
              support@campusdash.org
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Suspension and termination</h2>
          <p className="mt-3">
            You may stop using CampusDash at any time. We may suspend or terminate
            access, remove content, or take other protective action if you violate
            these Terms, create a risk, or if we need to protect the service or its
            users. Provisions that should reasonably survive termination will
            continue to apply.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Disclaimers and limitation of liability</h2>
          <p className="mt-3">
            CampusDash is provided on an &quot;as is&quot; and &quot;as available&quot;
            basis to the extent permitted by law. We do not promise that the
            service will always be available, error-free, secure, or meet every
            need. To the extent permitted by law, CampusDash Admin will not be
            responsible for indirect, incidental, special, consequential, or
            exemplary losses arising from your use of, or inability to use, the
            service or from arrangements made through it.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Changes to these Terms</h2>
          <p className="mt-3">
            We may update these Terms as the service changes. We will post updated
            Terms on this page and change the effective date. Continued use after
            an update means you accept the updated Terms.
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
