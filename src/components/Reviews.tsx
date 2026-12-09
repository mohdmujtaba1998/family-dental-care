
import {
  MessageCircleHeart,
  Star,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";

export default function Reviews() {
  return (
    <section id="reviews" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="section-label">PATIENT FEEDBACK</span>

            <h2 className="section-title mt-5">
              Your Experience
              <span className="block text-teal-700">
                Matters to Us
              </span>
            </h2>

            <p className="section-description mt-5 max-w-xl">
              Patient feedback helps us understand what matters
              most and how we can continue improving the dental
              care experience.
            </p>

            <a
              href="#contact"
              className="primary-button mt-7"
            >
              Contact Our Clinic
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="rounded-3xl border border-teal-100 bg-[#f0f9fa] p-8 sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-teal-700 shadow-sm">
              <MessageCircleHeart size={29} />
            </div>

            <h3 className="mt-6 text-2xl font-bold text-[#173047]">
              We Value Your Feedback
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Have you visited Family Dental Care? Your honest
              feedback can help other patients make informed
              decisions about their dental care.
            </p>

            <div className="mt-7 flex items-center gap-3 rounded-xl bg-white p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                <HeartHandshake size={23} />
              </div>
              <div>
                <p className="font-bold text-[#173047]">
                  Every Patient Matters
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Thank you for sharing your experience.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-1 text-amber-500">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={18}
                  className="fill-current opacity-40"
                />
              ))}
              <span className="ml-2 text-xs text-slate-500">
                Share your honest feedback
              </span>
            </div>
          </div>
        </div>

        <p className="mt-7 text-center text-xs text-slate-400">
          Verified patient reviews and ratings can be added here
          after receiving permission to display them.
        </p>
      </div>
    </section>
  );
}
