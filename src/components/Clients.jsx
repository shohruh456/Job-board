import React from "react";

const testimonialsData = [
  {
    id: 1,
    name: "Web Developer",
    company: "Google",
    icon: "🔍",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    rating: 5,
  },
  {
    id: 2,
    name: "UI Designer",
    company: "Apple",
    icon: "🍎",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    rating: 5,
  },
  {
    id: 3,
    name: "Product Manager",
    company: "Microsoft",
    icon: "🟦",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    rating: 5,
  },
];

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="rounded-3xl bg-white/50 backdrop-blur-sm p-8 shadow-lg shadow-slate-950/10 ring-1 ring-white/10 transition hover:shadow-xl hover:shadow-slate-950/15">
      <div className="mb-4 text-3xl">""</div>
      <p className="mb-6 text-sm leading-7 text-slate-700">
        {testimonial.text}
      </p>
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-slate-950">{testimonial.name}</p>
          <div className="mt-2 flex items-center gap-2">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-lg">
              {testimonial.icon}
            </div>
            <span className="text-sm text-slate-600">
              {testimonial.company}
            </span>
          </div>
        </div>
        <div className="flex gap-1">
          {[...Array(testimonial.rating)].map((_, i) => (
            <span key={i} className="text-lg">
              ⭐
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Clients = () => {
  return (
    <section className="bg-slate-100 px-6 py-16 text-slate-950 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-semibold leading-tight">
            What our Clients Say
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-sm text-slate-600 sm:text-base">
            Duis aute irure dolor in reprehenderit in voluptate cilum doore eu
            fugiat nulla pariatur.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonialsData.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
