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
    const products: Record<string, { title: string; description: string }> = {
      operis: { title: "Operis Business Management Software | Skyward", description: "Operis is business management software in development by Skyward Technologies, intended to help businesses organise operational workflows. Capabilities are not yet advertised." },
      eduos: { title: "EduOS School Management Software | Skyward", description: "EduOS is educational management software in development for schools and institutions. Explore its intended scope and current status from Skyward Technologies." },
      corely: { title: "Corely Business Technology Tools | Skyward", description: "Corely is a planned collection of essential business technology tools from Skyward Technologies. Scope and functionality are being defined." },
      ledgerly: { title: "Ledgerly Financial Tracking Software | Skyward", description: "Ledgerly is financial tracking software in development, intended to support financial organisation and visibility. Specific features are not yet verified for release." },
      "skyward-scholar": { title: "Skyward Scholar Education Technology | Skyward", description: "Skyward Scholar is a planned education technology platform for learners, educators and institutions. Its scope is being explored by Skyward Technologies." },
    };
    const insights: Record<string, { title: string; description: string }> = {
      "digital-transformation": { title: "Why Businesses Need Digital Transformation | Skyward", description: "Understand how businesses can improve processes, information flow and service through deliberate digital transformation planning." },
      "business-management-software": { title: "The Importance of Business Management Software | Skyward", description: "Learn how business management software can support more coherent operational records, workflows and decision making." },
      "technology-in-education": { title: "How Technology Is Transforming Education | Skyward", description: "Explore practical ways education technology can support learning and institutional administration when designed around its users." },
      "custom-vs-off-the-shelf": { title: "Custom Software vs Off-the-Shelf Software | Skyward", description: "Compare custom software and off-the-shelf products using requirements, fit, operating costs and long-term support." },
    };
    const productId = pathname.startsWith("/products/") ? pathname.split("/").pop() ?? "" : "";
    const insightId = pathname.startsWith("/insights/") ? pathname.split("/").pop() ?? "" : "";
    const detail = insightId.replaceAll("-", " ");
    const fallback = products[productId] ?? insights[insightId] ?? (detail ? { title: `${detail.replace(/\b\w/g, c => c.toUpperCase())} | Skyward Technologies`, description: `Read about ${detail} from Skyward Technologies.` } : { title: "Page Not Found | Skyward Technologies", description: "The requested page could not be found." });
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
