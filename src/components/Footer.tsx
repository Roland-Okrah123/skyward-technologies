import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import { siteConfig } from "../config/siteConfig";

function SocialMark({ kind }: { kind: "x" | "github" | "linkedin" }) {
  if (kind === "github") return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.75 2.2 4.16 1.55.1-.72.4-1.22.72-1.5-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.06 1.14a10.7 10.7 0 0 1 5.57 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.12 2.95.72.78 1.14 1.77 1.14 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06V22c0 .29.2.64.77.53A11.1 11.1 0 0 0 12 .9Z"/></svg>;
  if (kind === "linkedin") return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.96V9h2.97v9.45ZM6.45 7.71a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12 10.74h-2.96v-4.6c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.68H9.2V9h2.84v1.29h.04c.4-.74 1.36-1.52 2.8-1.52 2.99 0 3.55 1.97 3.55 4.53v5.15Z"/></svg>;
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.9 2h3.3l-7.2 8.23L23.5 22h-6.64l-5.2-6.8L5.7 22H2.4l7.7-8.8L1.9 2h6.8l4.7 6.2L18.9 2Zm-1.16 18h1.83L7.72 3.9H5.75L17.74 20Z"/></svg>;
}

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white w-full">

      <div className="max-w-7xl mx-auto px-6 py-12">


        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 items-start">


          {/* Brand Column */}
          <div>

            <div className="flex items-center gap-3 mb-4">

              <div className="bg-white rounded-md p-1.5">

                <img
                  src={logo}
                  alt="Skyward Technologies Logo"
                  className="w-20 h-20 object-contain"
                />

              </div>

              <p className="text-lg font-bold tracking-tight text-white">Skyward Technologies</p>
            </div>


            <p className="mt-2 text-slate-300 text-sm leading-relaxed max-w-xs">
              {siteConfig.tagline} We develop software and digital solutions for businesses and institutions in {siteConfig.location} and beyond.
            </p>


            <div className="flex gap-4 mt-5 text-sm">


              <a href={siteConfig.social.x} target="_blank" rel="noopener noreferrer" aria-label="Skyward Technologies on X (Twitter)" className="text-slate-400 hover:text-blue-400">
                <SocialMark kind="x" />
              </a>
              <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" aria-label="Skyward Technologies on GitHub" className="text-slate-400 hover:text-white">
                <SocialMark kind="github" />
              </a>
              <a href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Skyward Technologies on LinkedIn"
                className="text-slate-400 hover:text-blue-400"
              >
                <SocialMark kind="linkedin" />
              </a>


            </div>


          </div>




          {/* Solutions Column */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Solutions</h3>

            <ul className="space-y-3 text-slate-300 text-sm">
              <li><Link to="/services" className="hover:text-white transition">Websites</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Business Software</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Mobile Apps</Link></li>
              <li><Link to="/products" className="hover:text-white transition">Our Products</Link></li>
              <li><Link to="/solutions" className="hover:text-white transition">Industry Solutions</Link></li>
            </ul>
          </div>




          {/* Company Column */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Company</h3>

            <ul className="space-y-3 text-slate-300 text-sm">
              <li><Link to="/about" className="hover:text-white transition">About</Link></li>
              <li><Link to="/projects" className="hover:text-white transition">Projects</Link></li>
              <li><Link to="/insights" className="hover:text-white transition">Insights</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>




          {/* Contact / Support Column */}
          <div>

            <h3 className="text-lg font-bold mb-5">
              Get In Touch
            </h3>


            <div className="space-y-3 text-sm text-slate-400">


              <div>

                <p className="text-white">
                  Email
                </p>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-slate-400 hover:text-blue-400 transition break-all"
                >
                  {siteConfig.email}
                </a>
              </div>


              <div>

                <p className="text-white">
                  Phone / WhatsApp
                </p>

                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-slate-400 hover:text-blue-400 transition"
                >
                  {siteConfig.phoneDisplay}
                </a>

              </div>


              <div>

                <p className="text-white">
                  Location
                </p>

                <p>
                  {siteConfig.location} — Serving clients worldwide
                </p>

              </div>


            </div>


          </div>

        </div>




        <div className="border-t border-white/15 mt-10 pt-5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-300">

          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>

          <div className="flex gap-6">

            <Link to="/privacy-policy" className="hover:text-slate-300 transition">
              Privacy Policy
            </Link>

            <Link to="/terms-of-service" className="hover:text-slate-300 transition">
              Terms of Service
            </Link>

          </div>

        </div>


      </div>


    </footer>
  );
}
