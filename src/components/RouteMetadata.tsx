import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const base = "https://skywardtechsystems.com";
const pages: Record<string, { title: string; description: string }> = {
  "/": { title: "Skyward Technologies | Software Development in Ghana", description: "Custom business software, educational technology and e-commerce solutions from Ghana. SKYWARD TECHNOLOGIES. Technology that moves businesses forward." },
  "/about": { title: "About Skyward Technologies | SKYWARD TECHNOLOGIES", description: "Learn about Skyward Technologies, our philosophy, approach and commitment to useful software for businesses and institutions." },
  "/services": { title: "Software Development Services | Skyward Technologies", description: "Custom software development, business technology, educational technology, e-commerce and digital transformation services." },
  "/solutions": { title: "Business and Education Technology Solutions | Skyward", description: "Explore how Skyward Technologies approaches business management, education, e-commerce and digital transformation challenges." },
  "/products": { title: "Software Products | Skyward Technologies", description: "Meet Operis, EduOS, Corely, Ledgerly and Skyward Scholar, products in the Skyward Technologies ecosystem." },
  "/projects": { title: "Selected Software Projects | Skyward Technologies", description: "Explore selected software products and project work from Skyward Technologies." },
  "/insights": { title: "Business Technology Insights | Skyward Technologies", description: "Practical perspectives on digital transformation, business software, education technology and custom software decisions." },
  "/contact": { title: "Contact Skyward Technologies | Start a Project", description: "Discuss custom software, business systems, educational technology or e-commerce with Skyward Technologies in Ghana." },
  "/privacy-policy": { title: "Privacy Policy | Skyward Technologies", description: "How Skyward Technologies handles information submitted through this website." },
  "/terms-of-service": { title: "Terms of Service | Skyward Technologies", description: "Terms governing use of the Skyward Technologies website." },
};

export default function RouteMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const detail = pathname.startsWith("/insights/") ? pathname.split("/").pop()?.replaceAll("-", " ") : pathname.startsWith("/products/") ? pathname.split("/").pop()?.replaceAll("-", " ") : undefined;
    const fallback = detail ? { title: `${detail.replace(/\b\w/g, c => c.toUpperCase())} | Skyward Technologies`, description: `Learn about ${detail.replaceAll("-", " ")} from Skyward Technologies. Technology that moves businesses forward.` } : { title: "Page Not Found | Skyward Technologies", description: "The requested page could not be found." };
    const meta = pages[pathname] ?? fallback;
    document.title = meta.title;
    const setMeta = (selector: string, attr: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) { element = document.createElement("meta"); document.head.appendChild(element); }
      element.setAttribute(attr, value);
    };
    const canonical = `${base}${pathname === "/" ? "/" : pathname}`;
    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) { canonicalLink = document.createElement("link"); canonicalLink.rel = "canonical"; document.head.appendChild(canonicalLink); }
    canonicalLink.href = canonical;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[property="og:url"]', "content", canonical);
    setMeta('meta[name="twitter:title"]', "content", meta.title);
    setMeta('meta[name="twitter:description"]', "content", meta.description);
  }, [pathname]);
  return null;
}
