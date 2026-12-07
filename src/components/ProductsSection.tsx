import { Link } from "react-router-dom";

const products = [
  { id:"operis", name:"OPERIS", category:"Business Management Software", audience:"Businesses looking to improve how operational work is organised", overview:"Business management software in development, intended to help organisations bring operational information and workflows into a more coherent system. Specific features are not yet being advertised.", status:"In development"},
  { id:"eduos", name:"EDUOS", category:"Educational Management Software", audience:"Schools and other educational institutions", overview:"Educational management software in development for institutions considering purpose-built digital administration. Its product scope and functions are not yet confirmed for release.", status:"In development"},
  { id:"corely", name:"CORELY", category:"Essential Business Technology Tools", audience:"Businesses seeking focused digital tools for common needs", overview:"A planned product direction for practical business technology tools. Scope and functionality are being defined, and no operational capabilities are claimed.", status:"Planned"},
  { id:"ledgerly", name:"LEDGERLY", category:"Financial Tracking Software", audience:"Individuals and businesses seeking financial organisation", overview:"Financial tracking software in development, intended to support organisation and visibility of financial activity. Implemented functions are not yet verified for release.", status:"In development"},
  { id:"skyward-scholar", name:"SKYWARD SCHOLAR", category:"Education Technology Platform", audience:"Students, educators and educational institutions", overview:"A planned education technology platform. Its educational purpose and scope are being explored; no learning, integration or AI features are claimed.", status:"Planned"},
];

export default function ProductsSection() {
  return (
    <section aria-labelledby="products-heading" className="max-w-7xl mx-auto px-6">
      <p className="text-base font-bold tracking-wide text-blue-700">SKYWARD TECHNOLOGIES PRODUCTS</p>
      <h2 id="products-heading" className="mt-4 text-4xl md:text-6xl font-bold leading-tight tracking-tight text-slate-900">
        Software for business and education
      </h2>
      <p className="mt-5 max-w-3xl text-base md:text-lg leading-relaxed text-slate-600">
        Explore products in development and planning for business management, educational administration, financial tracking and essential business technology. We identify product status clearly and do not represent unreleased functions as available.
      </p>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map((p) => (
          <article key={p.id} className="border-t-2 border-blue-700 bg-white p-6 md:p-7">
            <p className="text-sm font-semibold text-blue-700">A Skyward Technologies Product</p>
            <h3 className="product-card-title mt-3 text-3xl md:text-4xl font-bold leading-tight tracking-tight text-slate-900">{p.name}</h3>
            <p className="mt-2 text-base md:text-lg font-semibold leading-snug text-slate-700">{p.category}</p>
            <p className="mt-4 text-base leading-relaxed text-slate-700">{p.overview}</p>
            <p className="mt-4 text-base leading-relaxed text-slate-600"><strong>Designed for:</strong> {p.audience}</p>
            <p className="mt-4 text-base font-semibold text-slate-700">Status: {p.status}</p>
            <Link to={`/products/${p.id}`} className="inline-block mt-5 text-base font-semibold text-blue-700 underline underline-offset-4">Read the {p.name} product overview →</Link>
          </article>
        ))}
      </div>
      <p className="mt-8 text-base leading-relaxed text-slate-600">
        Explore our <Link className="font-semibold text-blue-700 underline" to="/services">software development services</Link> and <Link className="font-semibold text-blue-700 underline" to="/solutions">business and education technology solutions</Link>.
      </p>
    </section>
  );
}
