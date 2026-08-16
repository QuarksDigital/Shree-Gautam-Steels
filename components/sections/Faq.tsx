import { FAQS } from "@/lib/faqs";
import Reveal from "@/components/ui/Reveal";

/**
 * Buyer FAQs.
 *
 * Rendered as native <details>/<summary> so the answers are in the server HTML
 * whether or not the accordion is open -which is what gets them picked up for
 * Google's FAQ treatment and quoted by answer engines. The matching FAQPage
 * JSON-LD is emitted from the homepage.
 */
export default function Faq() {
  return (
    <section
      id="faq"
      className="border-t border-(--line) bg-paper py-24 md:py-36"
    >
      <div className="mx-auto grid max-w-350 gap-14 px-6 md:grid-cols-[0.8fr_1.2fr] md:px-10">
        <div>
          <Reveal as="p" className="eyebrow mb-4">
            Buyer Questions
          </Reveal>
          <Reveal
            as="h2"
            className="font-display display-lg max-w-[10ch] font-light"
          >
            Before you <span className="italic">order</span>.
          </Reveal>
          <Reveal as="p" className="mt-6 max-w-sm text-steel-600">
            MOQs, materials, private label and export -the answers buyers ask
            for most. Anything else, just ask.
          </Reveal>
        </div>

        <div className="divide-y divide-(--line) border-y border-(--line)">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left">
                <h3 className="text-base font-semibold leading-snug md:text-lg">
                  {faq.question}
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-xl leading-none text-steel-400 transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl pr-10 text-sm leading-relaxed text-steel-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
