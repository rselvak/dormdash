import Link from "next/link";
import Image from "next/image";

const features = [
  { title: "Trips to and from college", icon: "route", tone: "bg-[#f3dddd] text-[#8c1515]", body: "Organize a trip, set the date and response deadline, and give everyone the details they need." },
  { title: "Package delivery", icon: "package", tone: "bg-[#f3dddd] text-[#8c1515]", body: "Heading to campus? Offer to take packages for other students along the way." },
  { title: "Ride Pool", icon: "car", tone: "bg-[#eceae5] text-[#262626]", body: "Create carpools, vanpools, public transport, and buspool events with your community." },
  { title: "Waiting lists that move", icon: "waiting", tone: "bg-[#f3dddd] text-[#8c1515]", body: "When a place opens, the earliest waiting participant gets the next opportunity." },
  { title: "Find your college community", icon: "search", tone: "bg-[#eceae5] text-[#262626]", body: "Search events by college, date, dorm, major, or event type and find the right plan." },
  { title: "My Events calendar", icon: "calendar", tone: "bg-[#f3dddd] text-[#8c1515]", body: "Keep organizing, accepted, waiting-list, and past events together in one view." },
  { title: "Share to WhatsApp", icon: "chat", tone: "bg-[#f3dddd] text-[#8c1515]", body: "Share published event details and an event link with a parent group in a few taps." },
  { title: "Notifications and exports", icon: "bell", tone: "bg-[#eceae5] text-[#262626]", body: "Keep participants updated and download the participant list when it is time to coordinate." },
  { title: "Student verification", icon: "mail", tone: "bg-[#eceae5] text-[#262626]", body: "Optionally verify a student with their college email for an extra layer of confidence." },
] as const;

type IconName = typeof features[number]["icon"] | "shield" | "spark";

function FeatureIcon({ name, className = "size-6" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    route: <><circle cx="6" cy="5" r="2" /><circle cx="18" cy="19" r="2" /><path d="M6 7v8a4 4 0 0 0 8 0V9a4 4 0 0 1 4-4h2" /></>,
    package: <><path d="m12 3 9 5v9l-9 5-9-5V8l9-5Z" /><path d="m3 8 9 5 9-5M12 13v9M7.5 5.5l9 5" /></>,
    car: <><path d="m5 7 2-4h10l2 4M4 7h16l2 6v6H2v-6l2-6ZM2 13h20M5 19v2M19 19v2M6 10h1M17 10h1" /></>,
    waiting: <><path d="M4 5h9M4 10h6M4 15h4" /><circle cx="16" cy="15" r="6" /><path d="M16 12v3l2 1" /></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4M17 3v4M3 11h18m-14 5 3 3 6-6" /></>,
    chat: <><path d="M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5a9 9 0 1 1 16.5-4.5Z" /><path d="M8 9c1 4 3 6 7 7l2-2-3-2-1 1-2-2 1-1-2-3-2 2Z" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    shield: <><path d="m12 3 8 3v6c0 5-8 10-8 10S4 17 4 12V6l8-3Z" /><path d="m8 12 3 3 5-6" /></>,
    spark: <><path d="m12 3 1.4 5.6L19 10l-5.6 1.4L12 17l-1.4-5.6L5 10l5.6-1.4L12 3Z" /><path d="m19 16 .5 2.5L22 19l-2.5.5L19 22l-.5-2.5L16 19l2.5-.5L19 16Z" /></>,
  };
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const faqs = [
  ["Who is CampusDash for?", "CampusDash is for parents and families coordinating trips, rides, packages, and campus plans for their college students."],
  ["Can I create my own event?", "Yes. Create an event, choose the college and trip details, set capacity, and decide whether others can join a waiting list."],
  ["What happens when an event is full?", "If the organizer enables a waiting list, families can join it. When someone withdraws, the next eligible participant is offered the available place."],
  ["Is my information private?", "Private drafts stay with their organizer. Published events are discoverable by the relevant college community, while account access is protected by secure sign-in."],
];

export function LandingPage() {
  return <div className="overflow-hidden">
    <section className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 sm:pt-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:pb-24" aria-labelledby="welcome-heading">
      <div className="pointer-events-none absolute -left-32 top-12 size-72 rounded-full bg-[#8c1515]/15 blur-3xl" aria-hidden="true" />
      <div className="relative">
        <Image
          src="/branding/campusdash-logo.png"
          alt="CampusDash"
          width={180}
          height={205}
          className="mb-6 h-28 w-auto object-contain object-left sm:h-36"
          priority
        />
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d9a6a6] bg-[#f3dddd] px-3.5 py-2 text-xs font-bold uppercase tracking-wide text-[#8c1515]"><span className="size-2 rounded-full bg-[#8c1515]" aria-hidden="true" /> Made for college families</p>
        <h1 id="welcome-heading" className="max-w-xl text-5xl font-semibold leading-[1.04] tracking-tight text-balance sm:text-6xl lg:text-7xl">Make every college trip <span className="text-accent">a little easier.</span></h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-muted sm:text-xl">Plan rides, share packages, and stay connected to the parents and students heading to the same college.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/sign-up" className="font-display inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-extrabold text-accent-foreground shadow-lg shadow-[#8c1515]/20 transition-transform hover:-translate-y-0.5">Join CampusDash <span className="ml-2" aria-hidden="true">→</span></Link>
          <Link href="#features" className="font-display inline-flex min-h-12 items-center justify-center rounded-full border-2 border-border bg-card px-6 py-3 text-sm font-extrabold transition-colors hover:border-accent">See what you can do</Link>
        </div>
        <p className="mt-5 text-sm text-muted">Create your profile, add your student, and find your college community.</p>
      </div>
      <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-label="Example CampusDash trip">
        <div className="absolute -right-4 -top-5 size-24 rounded-full bg-[#8c1515]/20 blur-sm" aria-hidden="true" />
        <div className="relative rounded-[2rem] border border-[#d9a6a6] bg-gradient-to-br from-[#f3dddd] via-[#faf9f6] to-[#eceae5] p-5 shadow-2xl shadow-[#8c1515]/10 sm:p-7">
          <div className="mb-5 flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[.18em] text-[#6b6b6b]">Next up</span><span className="rounded-full bg-[#f3dddd] px-3 py-1 text-xs font-bold text-[#8c1515]">3 places open</span></div>
          <div className="rounded-3xl border border-[#dedbd5] bg-[#ffffff] p-5 shadow-xl shadow-[#262626]/10 sm:p-6">
            <div className="flex items-start justify-between gap-3"><span className="grid size-12 place-items-center rounded-2xl bg-[#f3dddd] text-[#8c1515]"><FeatureIcon name="route" /></span><span className="rounded-full bg-[#eceae5] px-3 py-1 text-xs font-bold text-[#262626]">This Saturday</span></div>
            <h2 className="mt-5 text-2xl font-semibold">Heading to campus?</h2>
            <p className="mt-1 text-sm text-muted">Bring a passenger. Take a package. Help a family.</p>
            <div className="my-6 flex items-center justify-between gap-2 rounded-2xl border border-dashed border-[#b83b3b] bg-[#faf9f6] p-4 text-sm font-semibold"><span>Home</span><span className="text-accent" aria-hidden="true">→</span><span>UC campus</span></div>
            <div className="flex flex-wrap gap-2"><span className="rounded-full bg-[#eceae5] px-3 py-1.5 text-xs font-semibold text-[#262626]">Passenger transport</span><span className="rounded-full bg-[#f3dddd] px-3 py-1.5 text-xs font-semibold text-[#8c1515]">Package delivery</span></div>
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#dedbd5] bg-[#ffffff]/90 p-4"><span className="grid size-10 place-items-center rounded-xl bg-[#f3dddd] text-[#8c1515]"><FeatureIcon name="waiting" /></span><div><p className="text-sm font-bold">Full event? Stay in line.</p><p className="mt-1 text-xs leading-5 text-muted">Waiting lists keep the next family in the loop.</p></div></div>
        </div>
      </div>
    </section>

    <section id="features" aria-labelledby="features-heading" className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6 lg:pb-28">
      <div className="mb-9 max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.18em] text-accent">One place for the whole plan</p><h2 id="features-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Everything your college community needs.</h2><p className="mt-4 text-base leading-7 text-muted">From the first ride request to the final drop-off, CampusDash keeps the details easy to find and simple to share.</p></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{features.map(feature => <article key={feature.title} className="rounded-3xl border border-border bg-card p-5 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-lg sm:p-6"><span className={`mb-5 flex size-12 items-center justify-center rounded-2xl ${feature.tone}`}><FeatureIcon name={feature.icon} /></span><h3 className="text-lg font-semibold">{feature.title}</h3><p className="mt-2 text-sm leading-6 text-muted">{feature.body}</p></article>)}</div>
    </section>

    <section id="how-it-works" aria-labelledby="how-it-works-heading" className="mx-auto mb-20 grid w-full max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-16 lg:pb-8">
      <div className="rounded-[2rem] bg-[#262626] p-7 text-[#faf9f6] ring-1 ring-[#262626] sm:p-10"><span className="grid size-12 place-items-center rounded-2xl bg-[#8c1515]"><FeatureIcon name="spark" /></span><h2 className="mt-7 text-3xl font-semibold">A shared plan makes the journey better.</h2><p className="mt-4 leading-7 text-[#d6d3ce]">No more searching through scattered messages. Put the trip, people, deadlines, and updates in one place.</p><Link href="/sign-up" className="mt-7 inline-flex font-bold text-[#f0b5b5] hover:text-white">Start planning <span className="ml-2" aria-hidden="true">→</span></Link></div>
      <div><p className="text-xs font-bold uppercase tracking-[.18em] text-accent">How it works</p><h2 id="how-it-works-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Three simple steps to stay in sync.</h2><ol className="mt-8 grid gap-7 sm:grid-cols-3">{[["01", "Add your student", "Choose their college, major, and residence so you can find the right community."], ["02", "Find or create a plan", "Join a ride or campus trip, or organize your own with the details everyone needs."], ["03", "Keep it together", "Track responses, waiting lists, notifications, and calendar details in My Events."]].map(([number, title, body]) => <li key={number}><span className="text-4xl font-semibold text-[#8fcfc3]">{number}</span><h3 className="mt-3 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{body}</p></li>)}</ol></div>
    </section>

    <section id="safety" aria-labelledby="safety-heading" className="mx-auto mb-20 w-full max-w-6xl px-4 sm:px-6"><div className="rounded-[2rem] border border-[#d9a6a6] bg-[#f3dddd] p-7 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10"><div className="max-w-2xl"><div className="flex items-center gap-3 text-[#8c1515]"><FeatureIcon name="shield" className="size-8" /><p className="text-xs font-bold uppercase tracking-[.18em]">Built with care</p></div><h2 id="safety-heading" className="mt-4 text-3xl font-semibold tracking-tight">Your community, with thoughtful access.</h2><p className="mt-3 text-sm leading-7 text-muted">Secure sign-in, private drafts, organizer controls, and optional student email verification help families coordinate with confidence.</p></div><ul className="mt-7 grid shrink-0 gap-3 text-sm sm:grid-cols-2 lg:mt-0">{["Secure account sign-in", "Private organizer drafts", "College-specific discovery", "Optional email verification"].map(item => <li key={item} className="flex items-center gap-2 font-medium"><span className="grid size-6 place-items-center rounded-full bg-[#8c1515] text-xs font-bold text-[#faf9f6]" aria-hidden="true">✓</span>{item}</li>)}</ul></div></section>

    <section id="faq" aria-labelledby="faq-heading" className="mx-auto mb-20 w-full max-w-3xl px-4 sm:px-6"><div className="text-center"><p className="text-xs font-bold uppercase tracking-[.18em] text-accent">Questions, answered</p><h2 id="faq-heading" className="mt-3 text-3xl font-semibold tracking-tight">Good to know before you join.</h2></div><div className="mt-8 divide-y divide-border rounded-3xl border border-border bg-card px-5 sm:px-8">{faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">{question}<span className="text-xl text-accent transition-transform group-open:rotate-45" aria-hidden="true">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{answer}</p></details>)}</div></section>

    <section className="mx-auto mb-16 w-full max-w-6xl px-4 sm:px-6"><div className="rounded-[2rem] bg-accent px-6 py-10 text-center text-[#faf9f6] shadow-xl shadow-[#8c1515]/20 sm:px-10 sm:py-14"><h2 className="text-3xl font-semibold sm:text-4xl">Make the next trip a shared one.</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#f3dddd]">A ride, a package, a plan to meet your student. Bring your college community along with CampusDash.</p><Link href="/sign-up" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-[#faf9f6] px-6 py-3 text-sm font-bold text-[#8c1515] transition-colors hover:bg-white">Create your account</Link></div></section>
  </div>;
}
