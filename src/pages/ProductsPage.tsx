import ProductsSection from "../components/ProductsSection";


export default function ProductsPage() {

  return (

    <main className="pt-28 pb-20 bg-white min-h-screen">
      <header className="max-w-7xl mx-auto px-6 pb-10">
        <p className="text-sm font-semibold text-blue-700">SOFTWARE BY SKYWARD TECHNOLOGIES</p>
        <h1 className="mt-4 text-4xl md:text-6xl font-bold leading-tight text-slate-900">Products for business and education</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">Explore our business management, educational management, financial tracking and education technology product directions. Each overview explains its purpose and current development status.</p>
      </header>
      <ProductsSection />
    </main>

  );

}
