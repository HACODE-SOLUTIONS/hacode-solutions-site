import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { generateSEO } from "@/lib/seo";
import { ContactAmbient } from "@/components/ContactAmbient";
import { ContactForm } from "@/components/ContactForm";
import { SlabMark } from "@/components/SlabMark";

export const metadata = generateSEO({
  title: "Get in touch",
  description:
    "Tell HACODE the bottleneck slowing your company down. We deliver the outcome — less time, lower cost, no manual work.",
  path: "/contact",
});

const linkFocus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan";

function DirectContact({ delay }: { delay: string }) {
  return (
    <div className={`animate-rise motion-reduce:animate-none ${delay}`}>
      <p className="text-sm text-zinc-300">Or write directly</p>
      <a
        href="mailto:contact@hacode.solutions"
        className={`mt-2 inline-flex items-center gap-2 text-base font-medium text-white transition-colors duration-300 hover:text-brand-cyan ${linkFocus}`}
      >
        <Mail className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
        contact@hacode.solutions
      </a>
      <div className="mt-4 flex flex-col gap-1.5 text-sm text-zinc-300 sm:flex-row sm:flex-wrap sm:gap-x-4">
        <a
          href="mailto:sales@hacode.solutions"
          className={`w-fit underline decoration-white/20 underline-offset-4 transition duration-300 hover:text-white hover:decoration-white ${linkFocus}`}
        >
          Sales · sales@hacode.solutions
        </a>
        <a
          href="mailto:support@hacode.solutions"
          className={`w-fit underline decoration-white/20 underline-offset-4 transition duration-300 hover:text-white hover:decoration-white ${linkFocus}`}
        >
          Support · support@hacode.solutions
        </a>
      </div>
      <p className="mt-3 text-sm text-zinc-300">We reply within two business days.</p>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-brand-black text-white">
      <ContactAmbient />
      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="mx-auto my-auto w-full max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <Link
            href="/"
            className={`inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors duration-300 hover:text-white animate-rise motion-reduce:animate-none ${linkFocus}`}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            HACODE
          </Link>

          <div className="mt-10 grid items-start gap-12 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-20 xl:gap-28">
            <div className="min-w-0">
              <div className="flex items-center gap-3 animate-rise motion-reduce:animate-none [animation-delay:80ms]">
                <SlabMark className="h-12 w-auto" />
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-300">
                  Get in touch
                </p>
              </div>

              <div
                aria-hidden="true"
                className="mt-6 h-px w-16 origin-left animate-draw bg-gradient-to-r from-brand-slab via-white to-brand-cyan motion-reduce:animate-none [animation-delay:140ms]"
              />

              <h1
                id="contact-heading"
                className="mt-6 text-balance text-[1.65rem] font-semibold leading-[1.15] tracking-tight min-[390px]:text-[1.85rem] sm:text-4xl lg:text-[2.65rem] xl:text-5xl animate-rise motion-reduce:animate-none [animation-delay:160ms]"
              >
                Tell us the bottleneck.
                <span className="mt-2 block">We deliver the outcome.</span>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-300 sm:text-lg animate-rise motion-reduce:animate-none [animation-delay:240ms]">
                Share what is slowing the company down — we deliver the result.
              </p>

              <div className="mt-12 hidden lg:block">
                <DirectContact delay="[animation-delay:320ms]" />
              </div>
            </div>

            <ContactForm />

            <div className="lg:hidden">
              <DirectContact delay="[animation-delay:640ms]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
