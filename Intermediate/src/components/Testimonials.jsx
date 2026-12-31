import { Star } from 'lucide-react'
import { TESTIMONIALS } from '../data/products'
import { useReveal } from '../hooks/useReveal'

export default function Testimonials() {
  const { ref, visible } = useReveal()

  return (
    <section
      ref={ref}
      className="bg-ivory py-20 sm:py-28 lg:py-32 border-b border-beige-dark/60"
    >
      <div className="container-editorial">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <div className="eyebrow mb-5">Customer Stories</div>
            <h2 className="font-serif text-[clamp(2.4rem,4.2vw,3.7rem)] font-light leading-[1.06] text-forest">
              Quiet Notes <span className="italic">From the Ritual</span>
            </h2>
          </div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-charcoal-subtle border border-beige-dark bg-beige-light/60 px-4 py-2 self-start md:self-auto">
            Fictional sample testimonials
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9">
          {TESTIMONIALS.map((item, idx) => (
            <figure
              key={item.id}
              className={`flex flex-col justify-between bg-beige-light/45 border border-beige-dark p-8 sm:p-9 transition-all duration-500 ease-luxury hover:border-gold/70 hover:bg-ivory reveal reveal-delay-${
                idx + 1
              } ${visible ? 'is-visible' : ''}`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-charcoal-subtle">
                    Sample
                  </span>
                </div>

                <blockquote className="font-serif text-[22px] sm:text-2xl font-light italic leading-[1.45] text-forest">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-8 pt-6 border-t border-beige-dark/80 flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-forest">
                    {item.author}
                  </p>
                  <p className="mt-1 text-[11px] text-charcoal-subtle">{item.profile}</p>
                </div>
                <span className="text-[10px] uppercase tracking-[0.15em] text-gold-dark text-right">
                  {item.product}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
