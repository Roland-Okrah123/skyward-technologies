import { Link } from "react-router-dom";
import { getWhatsAppLink } from "../config/siteConfig";
const Hero = () => {
  return (
    <section className="min-h-[82vh] bg-white pt-28 pb-16">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">


        {/* LEFT SIDE */}

        <div className="min-w-0">

          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 text-sm font-semibold tracking-wide">
            SKYWARD TECHNOLOGIES
          </span>


          <h1 className="mt-6 text-5xl md:text-6xl font-bold leading-tight text-slate-900">

            Software for
            <br />

            <span className="text-blue-600">
              meaningful progress.
            </span>

          </h1>


          <p className="mt-6 text-lg text-gray-600 max-w-xl">

            We design and build custom software, business systems and digital products
            that help businesses and institutions solve practical problems and work better.

          </p>

          <div className="mt-6 flex items-center gap-2 text-sm font-medium text-gray-500">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            A Ghanaian technology company, building with purpose
          </div>


<div className="mt-8 flex flex-wrap gap-4 items-center">


  <Link
    to="/contact"
    className="
    bg-blue-700
    text-white
    px-8
    py-3
    rounded-xl
    font-semibold
    hover:bg-blue-800
    transition
    "
  >
    Start A Project
  </Link>



  <Link
    to="/solutions"
    className="
    border
    border-gray-300
    px-8
    py-3
    rounded-xl
    font-semibold
    hover:border-blue-600
    hover:text-blue-600
    transition
    "
  >
    View Solutions
  </Link>


  <a
    href={getWhatsAppLink()}
    target="_blank"
    rel="noopener noreferrer"
    className="
    px-8
    py-3
    rounded-xl
    font-semibold
    text-gray-600
    hover:text-blue-600
    transition
    "
  >
    Request Free Consultation →
  </a>


</div>
          


        </div>




        {/* RIGHT SIDE VISUAL */}

        <div className="relative min-w-0">


          <div className="
          bg-blue-700
          p-6 lg:p-10
          shadow-2xl">


            <div
className="
bg-white
rounded-2xl
px-6 lg:px-10
py-6 lg:py-8
shadow-sm
"
>


              <h2 className="hero-brand-heading text-4xl md:text-5xl font-bold leading-tight tracking-tight text-gray-900">

                SKYWARD TECHNOLOGIES

              </h2>


              <div className="mt-6 flex flex-col gap-4">


                <div className="w-full min-w-0 px-6 py-4 bg-gray-50 rounded-xl border border-gray-100 text-left leading-normal">
                  Software Development
                </div>


                <div className="w-full min-w-0 px-6 py-4 bg-gray-50 rounded-xl border border-gray-100 text-left leading-normal">
                  Business technology
                </div>


                <div className="w-full min-w-0 px-6 py-4 bg-gray-50 rounded-xl border border-gray-100 text-left leading-normal">
                  Education & commerce
                </div>


              </div>


            </div>


          </div>


        </div>


      </div>

    </section>
  );
};


export default Hero;
