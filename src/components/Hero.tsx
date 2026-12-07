import { Link } from "react-router-dom";
import { getWhatsAppLink } from "../config/siteConfig";
const Hero = () => {
  return (
    <section className="min-h-[82vh] bg-[#f7f6ef] pt-28 pb-16">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">


        {/* LEFT SIDE */}

        <div>

          <span className="inline-block px-4 py-2 bg-emerald-50 text-emerald-800 text-sm font-semibold tracking-wide">
            SKYWARD ASPIRATIONS
          </span>


          <h1 className="mt-6 text-5xl md:text-6xl font-bold leading-tight text-[#18352d]">

            Software for
            <br />

            <span className="text-emerald-700">
              meaningful progress.
            </span>

          </h1>


          <p className="mt-6 text-lg text-gray-600 max-w-xl">

            We design and build custom software, business systems and digital products
            that help businesses and institutions solve practical problems and work better.

          </p>

          <div className="mt-6 flex items-center gap-2 text-sm font-medium text-gray-500">
            <span className="w-2 h-2 rounded-full bg-emerald-700" />
            A Ghanaian technology company, building with purpose
          </div>


<div className="mt-8 flex flex-wrap gap-4 items-center">


  <Link
    to="/contact"
    className="
    bg-emerald-800
    text-white
    px-8
    py-3
    rounded-xl
    font-semibold
    hover:bg-emerald-900
    transition
    "
  >
    Start A Project
  </Link>



  <Link
    to="/products"
    className="
    border
    border-gray-300
    px-8
    py-3
    rounded-xl
    font-semibold
    hover:border-emerald-700
    hover:text-emerald-700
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

        <div className="relative">


          <div className="
          bg-[#174b3d]
          p-10
          shadow-2xl">


            <div
className="
bg-white
rounded-2xl
px-10
py-8
shadow-sm
"
>


              <h2 className="text-2xl font-bold text-gray-900">

                SKYWARD ASPIRATIONS

              </h2>


              <div className="mt-6 space-y-4">


                <div className="
px-6
py-4
bg-gray-50
rounded-xl
border
border-gray-100
">
                  Software Development
                </div>


                <div className="p-4 bg-gray-50 rounded-xl">
                  Business technology
                </div>


                <div className="p-4 bg-gray-50 rounded-xl">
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
