import { Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useRef, useState, type FormEvent } from "react";
export default function ContactForm() {

  const form = useRef<HTMLFormElement>(null);

  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [startedAt] = useState(() => Date.now());

  const sendEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();


    if (!form.current) return;
    const formData = new FormData(form.current);
    if (String(formData.get("company_website") ?? "").trim()) return;
    if (Date.now() - startedAt < 2500) {
      setStatus({ type: "error", message: "Please take a moment to review your details, then try again." });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

emailjs.sendForm(
  "service_5bjjada",
  "template_mtwixaj",
  form.current,
  {
    publicKey: "EAmKPvXBvMInlyb0D",
  }
)
    .then(() => {

      setStatus({ type: "success", message: "Your request was accepted by our email service. We will follow up using the details you provided." });

      form.current?.reset();

    })
   .catch(() => {

  console.error("Contact form submission failed.");

  setStatus({ type: "error", message: "Failed to send message. Please try again or reach us via WhatsApp." });

})
  .finally(() => {

    setIsSubmitting(false);

  });

  };
  return (
    <div className="grid lg:grid-cols-2 gap-12 items-start">

      {/* Information Side */}
      <div>

        <span className="
          inline-flex
          bg-blue-100
          text-blue-700
          px-4
          py-2
          rounded-full
          text-sm
          font-semibold
        ">
          Project Inquiry
        </span>


        <h2 className="
          mt-5
          text-4xl
          font-extrabold
          text-slate-900
          leading-tight
        ">
          Tell Us About Your Project
        </h2>


        <p className="
          mt-5
          text-slate-600
          leading-relaxed
        ">
          Share your idea with Skyward Technologies.
          Whether you need software development,
          business systems, education platforms,
          or digital solutions, our team is ready
          to help you build it.
        </p>


        <div className="mt-8 space-y-6">


          <div className="flex gap-4">

            <div className="
              w-10
              h-10
              rounded-full
              bg-blue-100
              text-blue-600
              flex
              items-center
              justify-center
              font-bold
            ">
              1
            </div>


            <div>

              <h3 className="font-bold text-slate-900">
                Submit Your Request
              </h3>

              <p className="text-sm text-slate-600">
                Tell us what you want to build.
              </p>

            </div>

          </div>



          <div className="flex gap-4">

            <div className="
              w-10
              h-10
              rounded-full
              bg-blue-100
              text-blue-600
              flex
              items-center
              justify-center
              font-bold
            ">
              2
            </div>


            <div>

              <h3 className="font-bold text-slate-900">
                We Contact You
              </h3>

              <p className="text-sm text-slate-600">
                We discuss your goals and requirements.
              </p>

            </div>

          </div>



          <div className="flex gap-4">

            <div className="
              w-10
              h-10
              rounded-full
              bg-blue-100
              text-blue-600
              flex
              items-center
              justify-center
              font-bold
            ">
              3
            </div>


            <div>

              <h3 className="font-bold text-slate-900">
                We Build Together
              </h3>

              <p className="text-sm text-slate-600">
                We transform your idea into a digital solution.
              </p>

            </div>

          </div>


        </div>


      </div>




      {/* Form Card */}

      <div className="
        bg-white
        rounded-3xl
        border
        border-slate-100
        shadow-lg
        p-8
      ">


  <form
  ref={form}
  onSubmit={sendEmail}
  className="space-y-5"
>
          <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
            <label htmlFor="company_website">Leave this field empty</label>
            <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
          </div>


          <div>

            <label htmlFor="from_name" className="block text-sm font-semibold text-slate-700 mb-2">
              Full Name
            </label>

            <input
  id="from_name" name="from_name"
  type="text"
  required
  placeholder="Your name"
              className="
                w-full
                border
                border-slate-200
                rounded-xl
                px-4
                py-3
                outline-none
                focus:border-blue-600
              "
            />

          </div>



          <div>

            <label htmlFor="from_email" className="block text-sm font-semibold text-slate-700 mb-2">
              Email Address
            </label>

            <input
  id="from_email" name="from_email"
  type="email"
  required
  placeholder="example@email.com"
  className="
    w-full
    border
    border-slate-200
    rounded-xl
    px-4
    py-3
    outline-none
    focus:border-blue-600
  "
/>

          </div>




          <div>

            <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">
              Phone Number
            </label>

           <input
              id="phone" name="phone"
              type="tel"
              required
              placeholder="+233"
              className="
                w-full
                border
                border-slate-200
                rounded-xl
                px-4
                py-3
                outline-none
                focus:border-blue-600
              "
            />

          </div>




          <div>

            <label htmlFor="service" className="block text-sm font-semibold text-slate-700 mb-2">
              Service Needed
            </label>


            <select
  id="service" name="service"
  required
  defaultValue=""
  className="
    w-full
    border
    border-slate-200
    rounded-xl
    px-4
    py-3
    outline-none
    focus:border-blue-600
  "
>

  <option value="" disabled>
    Select a service
  </option>

  <option>
    Software Development
  </option>

  <option>
    Website Development
  </option>

  <option>
    Mobile Application Development
  </option>

  <option>
    Business Management Systems
  </option>

  <option>
    School Management Systems
  </option>

  <option>
    AI & Automation Solutions
  </option>

  <option>
    Cloud Solutions
  </option>

  <option>
    UI/UX Design
  </option>

  <option>
    IT Consulting
  </option>

  <option>
    Other
  </option>

</select>

          </div>




          <div>

            <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
              Project Details
            </label>


            <textarea
              id="message" name="message"
              rows={5}
              placeholder="Describe your project..."
              required
              className="
                w-full
                border
                border-slate-200
                rounded-xl
                px-4
                py-3
                outline-none
                focus:border-blue-600
                resize-none
              "
            />


          </div>
          {status && (
  <p
    role="status" aria-live="polite" className={`text-center text-sm font-medium ${
      status.type === "success" ? "text-green-600" : "text-red-600"
    }`}
  >
    {status.message}
  </p>
)}



          <button
            type="submit"
            disabled={isSubmitting}
            className="
              w-full
              bg-blue-600
              hover:bg-blue-700
              disabled:opacity-60
              disabled:cursor-not-allowed
              text-white
              py-4
              rounded-xl
              font-semibold
              flex
              items-center
              justify-center
              gap-2
              transition
            "
          >

            {isSubmitting ? "Sending..." : "Send Project Request"}

            <Send size={18}/>

          </button>



        </form>


      </div>


    </div>
  );
}
