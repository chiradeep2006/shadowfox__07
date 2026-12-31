import { DIFFERENCE_PILLARS } from '../data/products'
import { useReveal } from '../hooks/useReveal'

export default function AurelleDifference() {
  const { ref, visible } = useReveal()

  return (
    <section
      ref={ref}
      data-surface="dark"
      className="relative bg-forest text-ivory py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      {/* Subtle geometric background rule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-[85%] bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />

      <div className="container-editorial relative">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end mb-16 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-7">
            <div className="eyebrow-light mb-5">The Aurelle Difference</div>
            <h2 className="font-serif text-[clamp(2.5rem,4.5vw,4.1rem)] font-light leading-[1.04] text-ivory">
              Less noise on the shelf.
              <br />
              <span className="italic text-gold-light">More intention in the formula.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-[15px] leading-[1.82] text-ivory/75 font-light max-w-md">
              We design every vessel, texture, and description around a single conviction: great
              skincare feels calm to understand and genuinely comforting to return to.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-ivory/15">
          {DIFFERENCE_PILLARS.map((pillar, i) => (
            <div
              key={pillar.index}
              className={`pt-9 pb-8 sm:pr-8 lg:px-7 first:lg:pl-0 last:lg:pr-0 border-b lg:border-b-0 lg:border-r last:border-r-0 border-ivory/15 reveal reveal-delay-${
                Math.min(i, 3)
              } ${visible ? 'is-visible' : ''}`}
            >
              <span className="font-serif text-3xl text-gold-light/90">{pillar.index}</span>
              <h3 className="mt-5 font-serif text-2xl text-ivory leading-snug">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.78] text-ivory/70 font-light">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
