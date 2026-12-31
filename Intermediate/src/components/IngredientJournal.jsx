import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { INGREDIENT_JOURNAL } from '../data/products'
import { useReveal } from '../hooks/useReveal'

export default function IngredientJournal() {
  const { ref, visible } = useReveal()
  const [activeId, setActiveId] = useState(null)

  return (
    <section
      id="ingredients"
      ref={ref}
      className="bg-ivory py-20 sm:py-28 lg:py-32 border-b border-beige-dark/60"
    >
      <div className="container-editorial">
        {/* Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-xl">
            <div className="eyebrow mb-5">The Ingredient Journal</div>
            <h2 className="font-serif text-[clamp(2.4rem,4.2vw,3.7rem)] font-light leading-[1.06] text-forest">
              Materials of <span className="italic">Quiet Efficacy</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.78] text-charcoal-muted font-light">
            A closer study of the lipids, vitamins, and botanical oils chosen for balance, texture,
            and everyday harmony.
          </p>
        </div>

        {/* 3 Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {INGREDIENT_JOURNAL.map((entry, idx) => {
            const expanded = activeId === entry.id
            return (
              <article
                key={entry.id}
                className={`group flex flex-col border-t border-beige-dark pt-6 reveal reveal-delay-${
                  idx + 1
                } ${visible ? 'is-visible' : ''}`}
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-gold-dark mb-4">
                  <span>{entry.issue}</span>
                  <span>{entry.latin}</span>
                </div>

                <div
                  data-cursor="image"
                  className="relative overflow-hidden bg-beige-light aspect-[4/3]"
                >
                  <img
                    src={entry.image}
                    alt={entry.name}
                    loading="lazy"
                    className={`h-full w-full object-cover object-center transition-transform duration-[1000ms] ease-luxury group-hover:scale-[1.06] reveal-image ${
                      visible ? 'is-visible' : ''
                    }`}
                  />
                </div>

                <h3 className="mt-6 font-serif text-3xl text-forest leading-tight">
                  {entry.name}
                </h3>

                <p className="mt-3 text-sm leading-[1.78] text-charcoal-muted font-light">
                  {entry.excerpt}
                </p>

                {expanded && (
                  <div className="mt-4 border-l-2 border-gold pl-4 py-1 text-xs leading-relaxed text-charcoal-subtle bg-beige-light/50 animate-fade-in">
                    <p>{entry.note}</p>
                    <p className="mt-2 uppercase tracking-[0.16em] text-[10px] text-forest">
                      Featured in: {entry.foundIn.join(' · ')}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setActiveId(expanded ? null : entry.id)}
                  className="mt-auto pt-5 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-forest hover:text-gold-dark transition-colors self-start"
                >
                  <span>{expanded ? 'Close Note' : 'Read Formulation Note'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
