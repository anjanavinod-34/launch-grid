import React from "react";




const plans = [
  {
    title: "Pre Order",
    price: "39,999",
    save: "Save 35%",
    color: "from-indigo-400 to-blue-100",
    borderColor: "border-indigo-400",
    features: [
      "Special discount",
      " Free Premium Case",
      "Early Shipping"
    ]
      
  },

  {
    title: "Retail",
    price: "44,999",
    save: "Save 20%",
    color: "from-indigo-800 to-blue-100",
    borderColor: "border-indigo-400",
    features: [
      "1-year Warranty",
      "Store Packup availiable",
      "More Sophistication"
     
    ],
  }

  
];

export default function Pricing() {

  return (
    <section
      id="pricing"
      className="py-20 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://pngimage.net/wp-content/uploads/2018/06/flat-design-background-png-3.png')",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 text-center">
        <h2 className="text-5xl font-bold text-white mb-30">Pricing Plans</h2>

        <div className="grid gap-10 md:grid-cols-2 ">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="relative bg-white/30 rounded-3xl backdrop-blur-xl shadow-lg p-6 pt-20 hover:scale-105 transition duration-300"
            >
              {/* POPULAR TAG */}
              {plan.popular && (
                <div className="absolute top-0 right-4 bg-red-500 text-white px-3 py-1 rounded-b-lg text-xs shadow">
                  POPULAR
                </div>
              )}

              {/* HEADER */}
              <div
                className={`absolute top-0 left-0 w-full h-24 rounded-t-3xl bg-gradient-to-r ${plan.color} flex items-center justify-center`}
              >
                <span className="text-white text-xl font-bold uppercase tracking-wide">
                  {plan.title}
                </span>
              </div>

              {/* PRICE CIRCLE */}
              <div
                className={`absolute left-1/2 transform -translate-x-1/2 -top-16 w-32 h-32 bg-white rounded-full border-8 ${plan.borderColor} flex flex-col items-center justify-center shadow-md`}
              >
                <span className="text-3xl font-extrabold text-slate-700">
                  {plan.price}
                </span>
                <span className="text-xs text-gray-500 font-semibold">
                  / Month
                </span>
              </div>

              {/* SAVE BADGE */}
              <div className="mt-20">
                <span className="inline-block border border-white/70 text-white px-4 py-1 rounded-full text-sm">
                  {plan.save}
                </span>
              </div>

              {/* FEATURES */}
              <ul className="mt-6 text-sm text-slate-800">
                {plan.features.map((f, i) => (
                  <li
                    key={i}
                    className="py-2 border-b border-white/40 font-medium"
                  >
                    {f}
                  </li>
                ))}
              </ul>

              {/* BUTTON */}
              <button className="mt-6 w-full bg-amber-200  text-slate-800 py-3 rounded-xl font-semibold hover:opacity-90 transition">
                BUY NOW
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
