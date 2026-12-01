import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  CalendarCheck,
  Check,
  ChevronDown,
  CircleDollarSign,
  CloudCog,
  DatabaseZap,
  Headphones,
  Mail,
  MessageCircle,
  Network,
  PhoneCall,
  PlugZap,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConsultationForm from "./_components/ConsultationForm";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://purplesofthub.com";

export const metadata: Metadata = {
  title: "AI & Business Automation Services | PurpleSoftHub",
  description:
    "Explore AI solutions and business automation services from PurpleSoftHub. Build intelligent assistants, automate workflows, capture leads and improve business operations.",
  alternates: { canonical: `${SITE_URL}/ai-business-automation` },
  openGraph: {
    title: "AI & Business Automation Services | PurpleSoftHub",
    description:
      "Practical AI systems, connected workflows and custom digital solutions for businesses ready to operate smarter.",
    url: `${SITE_URL}/ai-business-automation`,
    siteName: "PurpleSoftHub",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI & Business Automation Services | PurpleSoftHub",
    description:
      "Build intelligent assistants, automate workflows and improve business operations with PurpleSoftHub.",
  },
};

const solutions = [
  { icon: Headphones, title: "AI Customer Support", description: "Answer questions, qualify enquiries and escalate to a human when the conversation needs a personal touch.", benefits: ["Website assistants", "FAQ and knowledge-base support", "Lead qualification"] },
  { icon: DatabaseZap, title: "Lead Generation & CRM Automation", description: "Capture, organise and follow up with potential customers before good opportunities go cold.", benefits: ["Lead capture flows", "CRM integration", "Automated follow-ups"] },
  { icon: MessageCircle, title: "WhatsApp Business Automation", description: "Connect customer messaging to supported WhatsApp Business workflows for timely, consistent communication.", benefits: ["Official platform integrations", "Enquiry routing", "Appointment notifications"] },
  { icon: PhoneCall, title: "AI Voice Assistants", description: "Give callers a helpful first response, collect the right context and hand off conversations when needed.", benefits: ["Incoming call handling", "Enquiry qualification", "Human handoff"] },
  { icon: CalendarCheck, title: "Appointment & Booking Automation", description: "Make scheduling easier with confirmations, reminders and rescheduling workflows that keep calendars moving.", benefits: ["Online booking flows", "Calendar integrations", "Reminder notifications"] },
  { icon: Mail, title: "Email Marketing Automation", description: "Build thoughtful sequences that welcome, nurture and re-engage customers at the right moment.", benefits: ["Welcome sequences", "Lead nurturing", "Re-engagement campaigns"] },
  { icon: Workflow, title: "Custom AI Agents & Workflows", description: "Connect business processes and applications with intelligent systems built around how your team actually works.", benefits: ["Custom agents", "API integrations", "Automated data processing"] },
  { icon: BrainCircuit, title: "AI Reporting & Intelligence", description: "Turn operational data into reports, summaries and notifications that help teams act with more confidence.", benefits: ["Automated reports", "Business dashboards", "AI-assisted analysis"] },
];

const industries = [
  ["Real estate", "Property enquiries, lead qualification, viewing schedules and follow-up workflows."],
  ["Hotels & hospitality", "Booking questions, guest communication and operational notifications."],
  ["Restaurants", "Reservations, menu questions, customer feedback and campaign automation."],
  ["E-commerce & retail", "Product support, abandoned-cart follow-up and customer re-engagement."],
  ["Professional services", "Consultation requests, intake forms, scheduling and CRM workflows."],
  ["Education & training", "Admissions enquiries, student support and programme communication."],
  ["Marketing agencies", "Client reporting, lead routing, content workflows and internal assistants."],
  ["Creators & entrepreneurs", "Audience support, digital product operations and personal workflows."],
] as const;

const workflowSteps = [
  ["01", "Discovery", "Understand the business, its challenges and the systems already in place."],
  ["02", "Strategy", "Identify where technology and automation can provide practical value."],
  ["03", "Development & integration", "Build and connect the required systems around the real workflow."],
  ["04", "Testing & deployment", "Test the edge cases, document the handoffs and deploy with care."],
  ["05", "Support & optimisation", "Keep improving the system as the business, customers and priorities evolve."],
] as const;

const faqs = [
  ["What is business automation?", "Business automation uses software, integrations and carefully designed workflows to reduce repetitive manual work. The goal is not to automate everything; it is to make the important work more consistent and easier to manage."],
  ["How can AI help my business?", "AI can help with first-line customer support, internal knowledge, lead qualification, summaries, reporting and workflow decisions. We focus on practical use cases with clear human oversight."],
  ["Can you automate my existing processes?", "Yes. We start by mapping the current process, identifying bottlenecks and checking the systems involved before recommending what should be automated."],
  ["Can you build a custom AI assistant?", "Yes. We can build assistants around your website, knowledge base, internal documents or business workflows, with access controls and escalation paths where appropriate."],
  ["Can you integrate WhatsApp with my business?", "We can work with supported WhatsApp Business Platform integrations. Availability and messaging costs depend on your account, region and approved use case."],
  ["Can you connect my existing CRM?", "Usually. We assess the CRM's available APIs, webhooks and permissions before confirming the integration scope."],
  ["How long does implementation take?", "A focused workflow can take a few weeks. Larger connected systems depend on scope, integrations, data readiness and the level of testing required."],
  ["Do you provide ongoing support?", "Yes. Support can include monitoring, fixes, workflow improvements, reporting and technical guidance after launch."],
  ["Are third-party software costs included?", "No. Platform subscriptions, API usage, messaging, email, voice and other third-party costs are separate unless explicitly included in a written proposal."],
  ["Can you build a complete custom digital solution?", "Yes. PurpleSoftHub also builds websites, mobile applications, dashboards, e-commerce systems and digital experiences that can connect to the automation layer."],
] as const;

const technologyGroups = [
  ["Build", "Next.js · React · TypeScript · Tailwind CSS · Supabase · PostgreSQL · REST APIs"],
  ["AI & automation", "OpenAI API · Anthropic API · Ollama · OpenClaw · n8n · Make · Webhooks · RAG"],
  ["Business systems", "WhatsApp Business Platform · Email services · CRM platforms · Google Calendar · Payment gateways"],
  ["Infrastructure", "Vercel · Cloudinary · Supabase · Redis where appropriate · Secure API integrations"],
] as const;

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#8b5cf6]">{children}</p>;
}

export default function AiBusinessAutomationPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI & Business Automation Services",
    provider: { "@type": "Organization", name: "PurpleSoftHub", url: SITE_URL },
    areaServed: "Worldwide",
    serviceType: "AI implementation and business process automation",
    url: `${SITE_URL}/ai-business-automation`,
  };

  return (
    <main className="overflow-hidden bg-[#f8f7fc] text-[#171321] dark:bg-[#0b0815] dark:text-white">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <section className="relative overflow-hidden bg-[#120b22] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_14%,rgba(139,92,246,0.32),transparent_34%),radial-gradient(circle_at_15%_78%,rgba(99,102,241,0.18),transparent_30%)]" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-20 pt-28 sm:px-6 lg:grid-cols-[1fr_0.82fr] lg:items-center lg:px-8 lg:pb-28 lg:pt-40">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-200"><Sparkles className="h-3.5 w-3.5" /> AI & business automation</div>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[0.96] tracking-[-0.065em] sm:text-7xl lg:text-[5.8rem]">Make your business work <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-200 bg-clip-text text-transparent">smarter.</span></h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-violet-100/75 sm:text-lg">From intelligent customer support to automated workflows and custom digital solutions, PurpleSoftHub helps businesses eliminate repetitive work, improve customer experiences and build smarter operations.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link href="#consultation" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#32105c] transition hover:-translate-y-0.5">Book a Free Consultation <ArrowRight className="h-4 w-4" /></Link><Link href="#solutions" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3.5 text-sm font-bold text-white transition hover:border-violet-300/60 hover:bg-white/10">Explore Our Solutions</Link></div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-violet-100/60"><span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-violet-300" /> Human-aware implementation</span><span className="inline-flex items-center gap-2"><Network className="h-4 w-4 text-violet-300" /> Connected systems</span><span className="inline-flex items-center gap-2"><RefreshCw className="h-4 w-4 text-violet-300" /> Ongoing optimisation</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-[540px] lg:ml-auto"><div className="absolute -inset-6 rounded-[3rem] bg-violet-500/20 blur-3xl" /><div className="relative rounded-[2rem] border border-white/15 bg-white/[0.07] p-4 shadow-2xl backdrop-blur-xl"><div className="rounded-[1.5rem] border border-white/10 bg-[#0d0918] p-5"><div className="flex items-center justify-between border-b border-white/10 pb-4"><div className="flex items-center gap-2 text-sm font-semibold"><span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" /> Operations map</div><span className="rounded-full bg-violet-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-violet-200">Live logic</span></div><div className="relative my-5 grid grid-cols-3 gap-3"><div className="absolute left-[18%] right-[18%] top-1/2 h-px bg-gradient-to-r from-violet-400/20 via-violet-300 to-cyan-300/20" /><div className="absolute bottom-[18%] left-1/2 top-[18%] w-px bg-gradient-to-b from-violet-400/20 via-violet-300 to-cyan-300/20" />{[[Bot, "AI assistant", "Answers"], [DatabaseZap, "CRM", "Organises"], [CalendarCheck, "Calendar", "Schedules"], [MessageCircle, "WhatsApp", "Connects"], [Workflow, "Workflows", "Moves"], [CloudCog, "Reports", "Signals"]].map(([Icon, title, caption], index) => <div key={title as string} className={`relative z-10 rounded-2xl border border-white/10 bg-[#171025] p-3 text-center ${index === 0 ? "ring-1 ring-violet-400/70" : ""}`}><div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-violet-400/10 text-violet-200"><Icon className="h-4 w-4" /></div><p className="mt-2 text-[11px] font-semibold text-white">{title as string}</p><p className="mt-1 text-[10px] text-white/45">{caption as string}</p></div>)}</div><div className="flex items-center justify-between rounded-xl border border-emerald-300/15 bg-emerald-300/[0.06] px-3 py-2.5 text-[11px] text-emerald-200"><span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Connected workflow</span><span className="font-mono text-emerald-300/70">ready</span></div></div></div></div>
        </div>
      </section>

      <section className="border-b border-violet-100 bg-white py-14 dark:border-white/10 dark:bg-[#100b1c]"><div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8"><div><SectionLabel>Less friction. More momentum.</SectionLabel><h2 className="mt-4 max-w-md text-4xl font-semibold leading-tight tracking-[-0.05em]">Your business shouldn&apos;t run on repetitive tasks.</h2></div><div className="grid gap-3 sm:grid-cols-2"><div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 dark:border-rose-400/15 dark:bg-rose-400/[0.06]"><p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-500">Manual process</p><ul className="mt-4 space-y-3 text-sm leading-6 text-[#6b6875] dark:text-white/60">{["Customers wait for replies", "Leads disappear in inboxes", "Appointments get missed", "Systems stay disconnected"].map((item) => <li key={item} className="flex gap-2"><span className="text-rose-400">×</span>{item}</li>)}</ul></div><div className="rounded-2xl border border-violet-200 bg-violet-50 p-5 dark:border-violet-400/15 dark:bg-violet-400/[0.06]"><p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-600">Connected workflow</p><ul className="mt-4 space-y-3 text-sm leading-6 text-[#6b6875] dark:text-white/60">{["Helpful first responses", "Leads routed and followed up", "Bookings confirmed automatically", "One clearer operating picture"].map((item) => <li key={item} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-violet-500" />{item}</li>)}</ul></div></div></div></section>

      <section id="solutions" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"><div className="max-w-2xl"><SectionLabel>Solutions that earn their place</SectionLabel><h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">Practical AI for the work your team does every day.</h2><p className="mt-5 text-base leading-8 text-[#6b6875] dark:text-white/60">We build around the outcome you need: faster answers, cleaner handoffs, more consistent follow-up and better visibility.</p></div><div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{solutions.map(({ icon: Icon, title, description, benefits }) => <article key={title} className="group rounded-[1.5rem] border border-violet-100 bg-white p-6 shadow-[0_16px_50px_rgba(76,29,149,0.06)] transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-[0_24px_70px_rgba(76,29,149,0.12)] dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:hover:border-violet-400/50"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300"><Icon className="h-5 w-5" /></div><h3 className="mt-6 text-lg font-semibold tracking-[-0.03em]">{title}</h3><p className="mt-3 text-sm leading-7 text-[#6b6875] dark:text-white/60">{description}</p><ul className="mt-5 space-y-2 border-t border-violet-100 pt-5 text-xs font-medium text-[#6b6875] dark:border-white/10 dark:text-white/55">{benefits.map((benefit) => <li key={benefit} className="flex gap-2"><Check className="h-3.5 w-3.5 shrink-0 text-violet-500" />{benefit}</li>)}</ul><Link href="#consultation" className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-violet-700 dark:text-violet-300">Discuss this solution <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></Link></article>)}</div></section>

      <section className="border-y border-violet-100 bg-white py-20 dark:border-white/10 dark:bg-[#100b1c] lg:py-24"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><div className="max-w-2xl"><SectionLabel>Beyond the model</SectionLabel><h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">One connected technology partner.</h2><p className="mt-5 text-base leading-8 text-[#6b6875] dark:text-white/60">We combine product engineering, automation and creative digital capability. The right stack depends on the problem, the data and the people using it.</p></div><Link href="/services" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-violet-700 dark:text-violet-300">See all digital services <ArrowRight className="h-4 w-4" /></Link></div><div className="mt-12 grid gap-3 md:grid-cols-2">{technologyGroups.map(([label, value], index) => <div key={label} className="flex gap-5 rounded-2xl border border-violet-100 bg-[#f8f7fc] p-5 dark:border-white/10 dark:bg-white/[0.03]"><span className="font-mono text-xs text-violet-500">0{index + 1}</span><div><h3 className="font-semibold">{label}</h3><p className="mt-2 text-sm leading-7 text-[#6b6875] dark:text-white/55">{value}</p></div></div>)}</div><p className="mt-6 text-xs leading-6 text-[#6b6875] dark:text-white/40">Some platforms require separate client accounts, subscriptions or usage charges. We confirm the exact integration scope before implementation.</p></div></section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"><div className="max-w-2xl"><SectionLabel>Built for real operating contexts</SectionLabel><h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">Where the workflow meets the opportunity.</h2></div><div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{industries.map(([title, description], index) => <div key={title} className="rounded-2xl border border-violet-100 p-5 transition hover:border-violet-300 hover:bg-violet-50/60 dark:border-white/10 dark:hover:border-violet-400/40 dark:hover:bg-violet-400/[0.05]"><span className="font-mono text-xs text-violet-500">0{index + 1}</span><h3 className="mt-5 font-semibold">{title}</h3><p className="mt-2 text-sm leading-7 text-[#6b6875] dark:text-white/55">{description}</p></div>)}</div></section>

      <section className="bg-[#120b22] py-20 text-white lg:py-24"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="max-w-2xl"><SectionLabel>How it works</SectionLabel><h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">A thoughtful path from friction to flow.</h2></div><ol className="mt-12 grid gap-px overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/10 md:grid-cols-5">{workflowSteps.map(([number, title, description]) => <li key={number} className="bg-[#171025] p-6"><span className="font-mono text-xs text-violet-300">{number}</span><h3 className="mt-8 text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-white/55">{description}</p></li>)}</ol></div></section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"><div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start"><div><SectionLabel>Why PurpleSoftHub</SectionLabel><h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.05em]">One digital innovation partner. Multiple ways to grow.</h2></div><div className="grid gap-3 sm:grid-cols-2">{["Technology-focused solutions", "Creative and technical expertise", "Custom-built systems", "Practical AI implementation", "Connected business workflows", "Scalable digital infrastructure", "Ongoing technical assistance", "Integrated marketing support"].map((item) => <div key={item} className="flex items-center gap-3 rounded-xl border border-violet-100 bg-white p-4 text-sm font-medium shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300"><Check className="h-3.5 w-3.5" /></span>{item}</div>)}</div></div></section>

      <section className="border-y border-violet-100 bg-[#f1edff] py-20 dark:border-white/10 dark:bg-[#161026] lg:py-24"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><SectionLabel>Proposed packages</SectionLabel><h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">A place to start. A path to scale.</h2></div><p className="max-w-sm text-xs leading-6 text-[#6b6875] dark:text-white/45">Illustrative packages pending business approval. Third-party platform, API, messaging and usage charges are separate.</p></div><div className="mt-12 grid gap-4 lg:grid-cols-3">{[["AI Starter", "$499", "$149", "For small businesses beginning their automation journey.", ["One basic AI assistant or workflow", "Basic lead capture", "Customer response automation", "Initial configuration", "Basic support"]], ["AI Growth", "$1,499", "$399", "For businesses requiring connected workflows.", ["Advanced AI assistant", "Multiple automation workflows", "CRM integration", "Lead follow-up and appointments", "Performance reporting"]], ["AI Business Operations", "$3,499+", "$899+", "For businesses requiring advanced custom systems.", ["Custom AI assistants", "Multiple integrated workflows", "Advanced CRM automation", "Custom integrations", "Priority support"]]].map(([title, setup, monthly, description, inclusions], index) => <article key={title as string} className={`rounded-[1.5rem] border p-6 ${index === 1 ? "border-violet-500 bg-[#281044] text-white shadow-[0_24px_70px_rgba(76,29,149,0.2)]" : "border-violet-200 bg-white dark:border-white/10 dark:bg-white/[0.04]"}`}><div className="flex items-center justify-between"><h3 className="text-xl font-semibold">{title as string}</h3>{index === 1 ? <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-violet-200">Most flexible</span> : null}</div><p className={`mt-3 text-sm leading-7 ${index === 1 ? "text-white/60" : "text-[#6b6875] dark:text-white/55"}`}>{description as string}</p><div className="mt-7 border-y border-current/10 py-5"><p className="text-xs uppercase tracking-[0.16em] opacity-55">Setup from</p><p className="mt-1 text-3xl font-semibold">{setup as string}</p><p className="mt-3 text-xs uppercase tracking-[0.16em] opacity-55">Monthly from</p><p className="mt-1 text-xl font-semibold">{monthly as string}<span className="text-xs font-normal opacity-60"> / month</span></p></div><ul className={`mt-5 space-y-3 text-sm ${index === 1 ? "text-white/75" : "text-[#6b6875] dark:text-white/60"}`}>{(inclusions as string[]).map((item) => <li key={item} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />{item}</li>)}</ul><Link href="#consultation" className={`mt-7 inline-flex w-full items-center justify-center rounded-full px-4 py-3 text-sm font-bold ${index === 1 ? "bg-white text-[#281044]" : "bg-[#281044] text-white"}`}>Discuss this package</Link></article>)}</div><div className="mt-8 flex items-center gap-2 text-sm font-semibold text-violet-800 dark:text-violet-300"><CircleDollarSign className="h-4 w-4" /> Need something custom? <Link href="#consultation" className="underline underline-offset-4">Request a custom quote.</Link></div></div></section>

      <section id="consultation" className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8 lg:py-28"><div className="lg:pt-8"><SectionLabel>Start with the right problem</SectionLabel><h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">Let&apos;s build something smarter for your business.</h2><p className="mt-5 text-base leading-8 text-[#6b6875] dark:text-white/60">Tell us what is slowing the business down. We&apos;ll help identify the opportunities, solve the right problems and recommend a practical next step.</p><div className="mt-8 space-y-4 text-sm text-[#6b6875] dark:text-white/55"><p className="flex gap-3"><Zap className="h-5 w-5 shrink-0 text-violet-500" /> No-obligation discovery conversation</p><p className="flex gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-violet-500" /> Clear scope before implementation</p><p className="flex gap-3"><PlugZap className="h-5 w-5 shrink-0 text-violet-500" /> Existing systems considered first</p></div></div><ConsultationForm /></section>

      <section className="border-t border-violet-100 bg-white py-20 dark:border-white/10 dark:bg-[#100b1c]"><div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8"><div className="text-center"><SectionLabel>Questions, answered clearly</SectionLabel><h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em]">Before we build, let&apos;s make it clear.</h2></div><div className="mt-10 divide-y divide-violet-100 rounded-2xl border border-violet-100 bg-[#f8f7fc] px-5 dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03]">{faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-base font-semibold marker:hidden">{question}<ChevronDown className="h-4 w-4 shrink-0 text-violet-500 transition-transform group-open:rotate-180" /></summary><p className="max-w-3xl pr-8 pt-3 text-sm leading-7 text-[#6b6875] dark:text-white/55">{answer}</p></details>)}</div></div></section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"><div className="relative overflow-hidden rounded-[2rem] bg-[#281044] px-6 py-12 text-white sm:px-12"><div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl" /><div className="relative max-w-3xl"><SectionLabel>Ready when you are</SectionLabel><h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">Ready to build a smarter business?</h2><p className="mt-5 max-w-2xl text-base leading-8 text-white/65">Let&apos;s identify the opportunities, solve the right problems and build digital systems that move your business forward.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href="#consultation" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#281044]">Book Your Free Consultation <ArrowRight className="h-4 w-4" /></Link><Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold text-white">Contact PurpleSoftHub</Link></div></div></div></section>
      <Footer />
    </main>
  );
}
