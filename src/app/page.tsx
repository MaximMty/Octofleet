import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import LuxuryYachtHero from '@/components/hero/LuxuryYachtHero';

const capabilities = [
  {
    title: 'Stock against specification',
    body: 'Required and current quantities for provisioning, engine room, safety, deck and housekeeping, with shortfalls worked out for you.',
  },
  {
    title: 'Google Sheets that stay in sync',
    body: 'Connect each vessel’s spreadsheet and map its columns. If someone edits the same item in the app and the sheet, it’s flagged for review instead of overwritten.',
  },
  {
    title: 'Access that matches the job',
    body: 'Admins set fleet standards, masters approve restocks on their vessels, and owners see only their own boats.',
  },
];

const steps = [
  {
    title: 'Set up the vessel',
    desc: 'Register the yacht, assign its owner and master, and define required quantities or link a sheet.',
  },
  {
    title: 'Log every movement',
    desc: 'Additions, consumption, adjustments and transfers are recorded with who, when, and the before and after counts.',
  },
  {
    title: 'Request and approve',
    desc: 'Owners request what’s missing. Masters review and approve before anything is ordered.',
  },
  {
    title: 'Confirm on delivery',
    desc: 'Stock only changes once goods are received onboard. Export a compliance CSV whenever you need one.',
  },
];

export default function PublicHomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#060B16] text-slate-100 font-sans selection:bg-[#e9cf9a] selection:text-[#0b1220]">
      {/* Floating glass navigation */}
      <header className="fixed top-4 inset-x-0 z-40 px-4">
        <div
          className="
            mx-auto max-w-5xl h-14 pl-6 pr-2 flex items-center justify-between gap-6
            rounded-full border border-white/20
            bg-gradient-to-b from-white/[0.14] to-white/[0.05]
            backdrop-blur-2xl backdrop-saturate-150
            shadow-[0_8px_32px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(255,255,255,0.06)]
          "
        >
          <Link href="/" className="font-serif text-xl tracking-wide text-white">
            Octofleet
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm text-white/75">
            <a href="#capabilities" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#workflow" className="hover:text-white transition-colors">
              How it works
            </a>
            <a href="#access" className="hover:text-white transition-colors">
              Roles
            </a>
          </nav>

          <div className="flex items-center gap-1">
            <Link
              href="/login"
              className="px-4 py-2 text-sm text-white/80 hover:text-white transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full bg-white/90 hover:bg-white px-5 py-2.5 text-sm font-medium text-[#0b1220] transition-colors"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      <LuxuryYachtHero />

      {/* Capabilities */}
      <section id="capabilities" className="py-28 bg-[#060B16]">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-14">
          <h2 className="lg:col-span-5 font-serif text-4xl sm:text-5xl font-light leading-[1.1] text-white">
            Built for the people who run the boat.
          </h2>
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {capabilities.map((c) => (
              <div key={c.title} className="py-8 grid sm:grid-cols-5 gap-3 sm:gap-8">
                <h3 className="sm:col-span-2 text-lg text-white">{c.title}</h3>
                <p className="sm:col-span-3 text-slate-400 leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="py-28 bg-[#0A1122]">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-white max-w-2xl leading-[1.1]">
            From spec sheet to stocked shelves.
          </h2>
          <ol className="mt-16 grid md:grid-cols-4 gap-x-10 gap-y-12">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-white/15 pt-6">
                <span className="font-serif text-3xl text-[#e9cf9a]">{i + 1}</span>
                <h3 className="mt-4 text-white text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Roles / CTA */}
      <section id="access" className="py-28 bg-[#060B16]">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-white leading-[1.1]">
              See it as an admin, a master, or an owner.
            </h2>
            <p className="mt-5 text-slate-400 leading-relaxed">
              Pick a role at sign-in and explore the same fleet from each point of view.
            </p>
          </div>
          <Link
            href="/login"
            className="group inline-flex items-center gap-2.5 self-start md:self-auto rounded-full bg-[#e9cf9a] px-7 py-3.5 text-sm font-medium text-[#0b1220] hover:bg-white transition-colors"
          >
            Choose a role
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <span className="font-serif text-base text-slate-300">Octofleet</span>
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="hover:text-white transition-colors">
              Dashboard
            </Link>
            <Link href="/login" className="hover:text-white transition-colors">
              Sign in
            </Link>
            <span>© {new Date().getFullYear()} Octofleet</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
