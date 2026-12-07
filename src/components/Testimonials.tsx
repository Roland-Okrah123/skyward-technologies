import { useState, type FormEvent } from "react";
import { ArrowRight, Star } from "lucide-react";
import { approvedReviews } from "../data/approvedReviews";

type Status = { type: "success" | "error"; message: string } | null;
const endpoint = "https://formsubmit.co/ajax/support.skywardtechnologies@gmail.com";

export default function Testimonials() {
  const [formOpen, setFormOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>(null);
  const [rating, setRating] = useState(0);

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if ((form.elements.namedItem("website") as HTMLInputElement | null)?.value) return;
    if (!rating) { setStatus({ type: "error", message: "Choose a star rating before submitting." }); return; }
    setBusy(true); setStatus(null);
    const data = new FormData(form);
    data.set("Rating", `${rating} out of 5`);
    data.set("_subject", "New Skyward Technologies website review");
    data.set("_template", "table");
    data.set("_captcha", "true");
    data.delete("website");
    try {
      const response = await fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body: data });
      const result = await response.json() as { success?: string | boolean; message?: string };
      if (!response.ok || result.success === "false" || result.success === false) throw new Error(result.message || "Submission was not accepted.");
      setStatus({ type: "success", message: "Thank you. Your review has been submitted for moderation and will only be published after approval." });
      form.reset(); setRating(0);
    } catch {
      setStatus({ type: "error", message: "We could not confirm your submission. Please try again or email support.skywardtechnologies@gmail.com." });
    } finally { setBusy(false); }
  }

  return <div className="max-w-7xl mx-auto px-6"><div className="text-center max-w-3xl mx-auto"><p className="text-sm font-semibold tracking-widest text-blue-700">CLIENT FEEDBACK</p><h2 className="mt-3 text-3xl md:text-4xl font-bold text-slate-900">Experiences, shared with permission.</h2><p className="mt-4 text-slate-600">Reviews are published only after they are received and approved by our team.</p></div>
    {approvedReviews.length ? <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{approvedReviews.map((r,i)=><article key={`${r.name}-${i}`} className="bg-white border border-slate-100 p-7"><div className="flex" aria-label={`${r.rating} out of 5 stars`}>{Array.from({length:5},(_,n)=><Star key={n} size={18} className={n<r.rating?"fill-blue-600 text-blue-600":"text-slate-300"} aria-hidden="true" />)}</div>{r.title&&<h3 className="mt-4 font-bold text-slate-900">{r.title}</h3>}<p className="mt-3 text-slate-700 leading-relaxed">“{r.review}”</p><p className="mt-5 font-semibold text-blue-700">{r.name}</p></article>)}</div>:<div className="mt-10 mx-auto max-w-2xl border border-slate-100 bg-white p-8 text-center"><p className="text-lg font-semibold text-slate-900">We’re welcoming our first approved reviews.</p><p className="mt-2 text-slate-600">Have worked with Skyward Technologies? Share your honest experience. Every submission is reviewed before it appears here.</p></div>}
    <div className="mt-8 text-center"><button type="button" onClick={()=>{setFormOpen(v=>!v);setStatus(null);}} aria-expanded={formOpen} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-700 px-7 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-800 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">{formOpen?"Close review form":"Write a Review"}{!formOpen&&<ArrowRight size={18} aria-hidden="true" />}</button></div>
    {formOpen&&<form onSubmit={submitReview} className="mt-8 mx-auto max-w-2xl space-y-5 border border-slate-100 bg-white p-6 md:p-8"><div><label htmlFor="review-name" className="block font-semibold text-slate-800">Full name <span aria-hidden="true">*</span></label><input id="review-name" name="Full name" required maxLength={100} autoComplete="name" className="mt-2 w-full border border-slate-300 px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600" /></div><fieldset><legend className="font-semibold text-slate-800">Star rating <span aria-hidden="true">*</span></legend><div className="mt-2 flex gap-2" role="radiogroup" aria-label="Star rating">{[1,2,3,4,5].map(n=><button type="button" key={n} role="radio" aria-checked={rating===n} aria-label={`${n} star${n===1?"":"s"}`} onClick={()=>setRating(n)} className="min-h-11 min-w-11 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"><Star aria-hidden="true" className={n<=rating?"mx-auto fill-blue-600 text-blue-600":"mx-auto text-slate-400"}/></button>)}</div></fieldset><div><label htmlFor="review-title" className="block font-semibold text-slate-800">Review title <span className="font-normal text-slate-500">(optional)</span></label><input id="review-title" name="Review title" maxLength={120} className="mt-2 w-full border border-slate-300 px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600" /></div><div><label htmlFor="review-text" className="block font-semibold text-slate-800">Your review <span aria-hidden="true">*</span></label><textarea id="review-text" name="Review" required minLength={15} maxLength={2000} rows={5} className="mt-2 w-full border border-slate-300 px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600" /></div><div><label htmlFor="review-email" className="block font-semibold text-slate-800">Email <span className="font-normal text-slate-500">(optional)</span></label><input id="review-email" name="Email" type="email" autoComplete="email" maxLength={254} className="mt-2 w-full border border-slate-300 px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600" /></div><div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden"><label htmlFor="review-website">Leave this empty</label><input id="review-website" name="website" tabIndex={-1} autoComplete="off" /></div><p className="text-sm text-slate-600">Submissions are emailed to our team for moderation. They are not published automatically.</p>{status&&<p role="status" aria-live="polite" className={status.type==="success"?"text-blue-700":"text-red-700"}>{status.message}</p>}<button disabled={busy} className="min-h-12 w-full bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">{busy?"Submitting…":"Submit review"}</button></form>}
  </div>;
}
