import { Link } from "react-router-dom";
import { ArrowRight, Building2, GraduationCap, ShoppingBag } from "lucide-react";
import { getWhatsAppLink } from "../config/siteConfig";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-32 pb-16 md:pt-36 md:pb-24">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -left-28 bottom-0 h-64 w-64 rounded-full bg-slate-100 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700 md:text-sm">
            Thoughtful technology. Meaningful progress.
          </span>

          <h1 className="mt-7 text-[2.65rem] font-extrabold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-5xl md:text-6xl lg:text-[4.15rem]">
            Technology that moves{" "}
            <span className="text-blue-700">businesses forward.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
            We turn real-world challenges into thoughtful digital solutions—helping businesses, schools and organisations work smarter, serve better and grow with confidence.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Link
              to="/contact"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-blue-700 px-7 py-4 text-base font-bold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200"
            >
              Let’s build something useful <ArrowRight size={19} />
            </Link>
            <Link
              to="/solutions"
              className="inline-flex min-h-14 items-center justify-center rounded-xl border border-slate-200 bg-white px-7 py-4 text-base font-bold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              Explore our solutions
            </Link>
          </div>

          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-700"
          >
            Have an idea? Talk it through with us <ArrowRight size={15} />
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -right-3 -top-3 h-full w-full rounded-[2rem] bg-blue-700 sm:-right-5 sm:-top-5" />
          <div className="relative rounded-[1.75rem] border border-slate-100 bg-white p-6 shadow-[0_24px_70px_-24px_rgba(15,23,42,0.28)] sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">Skyward Technologies</p>
                <h2 className="hero-brand-heading mt-3 max-w-sm text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-3xl">
                  Turning challenges into progress.
                </h2>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                <ArrowRight size={23} />
              </div>
            </div>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Practical digital tools, designed around the people and work that matter.
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700"><Building2 size={21} /></span>
                <div><p className="font-bold text-slate-900">Business technology</p><p className="mt-1 text-sm text-slate-500">Simplify operations and support better decisions.</p></div>
              </div>
              <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700"><GraduationCap size={21} /></span>
                <div><p className="font-bold text-slate-900">Education solutions</p><p className="mt-1 text-sm text-slate-500">Make learning and administration work better.</p></div>
              </div>
              <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700"><ShoppingBag size={21} /></span>
                <div><p className="font-bold text-slate-900">Digital products</p><p className="mt-1 text-sm text-slate-500">Create useful, connected experiences for customers.</p></div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-5 text-sm font-semibold text-slate-500">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Built with purpose. Focused on real progress.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
