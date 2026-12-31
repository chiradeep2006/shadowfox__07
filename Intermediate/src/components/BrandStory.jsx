import { useReveal } from '../hooks/useReveal'

const PRINCIPLES = [
  {
    num: '01',
    title: 'Ingredient-Conscious',
    text: 'Deliberately pared-back compositions featuring widely studied humectants, lipids, and botanical extracts.',
  },
  {
    num: '02',
    title: 'Thoughtful Routines',
    text: 'Each vessel is numbered to fit effortlessly into a calm morning and evening rhythm—never ten confusing steps.',
  },
  {
    num: '03',
    title: 'Modern Formulation',
    text: 'Inspired by contemporary skincare science with attention to texture, stability, pH harmony, and gentle feel.',
  },
  {
    num: '04',
    title: 'Simplicity & Consistency',
    text: 'Created to feel pleasant enough to reach for every single day, respecting both your time and your skin.',
  },
]

export default function BrandStory() {
  const { ref, visible } = useReveal()

  return (
    <section
      id="philosophy"
      ref={ref}
      className="relative bg-beige/35 py-20 sm:py-28 lg:py-32 border-b border-beige-dark/60"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Photography */}
          <div
            className={`lg:col-span-5 relative reveal-image ${visible ? 'is-visible' : ''}`}
          >
            <div
              data-cursor="image"
              className="relative overflow-hidden aspect-[4/5] bg-beige shadow-soft group"
            >
              <img
                src="/images/story.jpg"
                alt="Glass laboratory pipette releasing a single golden serum droplet beside white camellia blossom"
                className="h-full w-full object-cover object-center transition-transform duration-[1100ms] ease-luxury group-hover:scale-[1.05]"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-charcoal-subtle">
              <span>Editorial Monograph</span>
              <span>Balance · Clarity · Restraint</span>
            </div>
          </div>

          {/* Editorial Copy & Pillars */}
          <div
            className={`lg:col-span-7 reveal reveal-delay-1 ${visible ? 'is-visible' : ''}`}
          >
            <div className="eyebrow mb-6">Our Philosophy</div>
            <h2 className="font-serif text-[clamp(2.4rem,4.4vw,4rem)] font-light leading-[1.05] text-forest">
              BEAUTY IS PERSONAL.
              <br />
              <span className="italic font-normal">SCIENCE IS ESSENTIAL.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-[15px] sm:text-base leading-[1.85] text-charcoal-muted font-light">
              AURELLE was conceived as an antidote to hurried beauty trends and crowded shelves.
              We believe skincare should feel quiet, transparent, and deeply respectful of the
              person using it—bringing together refined sensory textures and ingredient-conscious
              formulations inspired by modern cosmetic science.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-[1.8] text-charcoal-subtle font-light">
              Every AURELLE product is a fictional concept created without exaggerated guarantees
              or medical claims—focused instead on comfort, ritual, and everyday consistency.
            </p>

            {/* 2x2 Minimal Architectural Principles Grid */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 border-t border-beige-dark pt-10">
              {PRINCIPLES.map((item) => (
                <div key={item.num} className="group">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[11px] font-medium tracking-[0.2em] text-gold-dark">
                      {item.num}
                    </span>
                    <h3 className="font-serif text-2xl text-forest group-hover:text-forest-light transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 pl-7 text-sm leading-[1.7] text-charcoal-muted font-light">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
