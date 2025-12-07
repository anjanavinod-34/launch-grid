import { useState } from "react";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.stopPropagation();
    e.preventDefault();

    setSubmitted(true);
    setEmail("");
  }

  return (
    <section
      id="cta"
      className="py-20 mt-10 rounded-3xl"
    >
      <div className="container text-center">
        <h2 className="text-3xl font-bold text-white">
          Stay Updated on NovaX Launch
        </h2>
        <p className="mt-3 text-white/80">
          Join our exclusive waitlist for early access.
        </p>

        {submitted ? (
          <p className="mt-6 bg-white/20 p-4 rounded-xl text-white">
            🎉 Thanks! We'll notify you soon.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col sm:flex-row justify-center gap-4"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-3 rounded-xl border-white bg-white text-black w-72"
            />

            <button className="bg-white text-indigo-700 font-semibold px-6 py-3 rounded-xl hover:bg-slate-100 transition">
              Notify Me
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
