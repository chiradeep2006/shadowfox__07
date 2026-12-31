import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import BrandStory from '../components/BrandStory'
import ProductCard from '../components/ProductCard'
import IngredientJournal from '../components/IngredientJournal'
import RoutineBuilder from '../components/RoutineBuilder'
import AurelleDifference from '../components/AurelleDifference'
import Testimonials from '../components/Testimonials'
import Newsletter from '../components/Newsletter'
import { CATEGORIES, PRODUCTS } from '../data/products'
import { useReveal } from '../hooks/useReveal'

export default function HomePage() {
  const { ref: editRef, visible: editVisible } = useReveal()
  const featured = [
    PRODUCTS.find((p) => p.id === 'aurelle-gentle-cleanser'),
    PRODUCTS.find((p) => p.id === 'aurelle-vitamin-c-serum'),
    PRODUCTS.find((p) => p.id === 'aurelle-hydrating-moisturiser'),
  ].filter(Boolean)

  return (
    <div className="bg-ivory">
      <HeroSection />

      {/* Quiet Editorial Manifesto Strip */}
      <div className="bg-ivory border-b border-beige-dark/70">
        <div className="container-editorial py-6 flex flex-wrap items-center justify-center sm:justify-between gap-x-8 gap-y-3 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-charcoal-subtle">
          <span>Fragrance-Free Formulations</span>
          <span className="hidden sm:inline h-1 w-1 rounded-full bg-gold" />
          <span>Modern Lipid &amp; Humectant Science</span>
          <span className="hidden sm:inline h-1 w-1 rounded-full bg-gold" />
          <span>Thoughtful Glass Vessels</span>
          <span className="hidden md:inline h-1 w-1 rounded-full bg-gold" />
          <span className="hidden md:inline">No Exaggerated Claims</span>
        </div>
      </div>

      {/* Signature Collection Preview */}
      <section
        ref={editRef}
        className="bg-ivory py-20 sm:py-28 lg:py-32 border-b border-beige-dark/60"
      >
        <div className="container-editorial">
          <div
            className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 reveal ${
              editVisible ? 'is-visible' : ''
            }`}
          >
            <div className="max-w-xl">
              <div className="eyebrow mb-5">The Signature Edit</div>
              <h2 className="font-serif text-[clamp(2.5rem,4.4vw,3.9rem)] font-light leading-[1.05] text-forest">
                Three Pillars of a <span className="italic">Calm Ritual</span>
              </h2>
            </div>

            <div className="flex flex-col sm:items-end gap-5">
              <p className="text-sm leading-[1.75] text-charcoal-muted font-light max-w-sm lg:text-right">
                Explore the foundational cleanser, radiance serum, and barrier cream—or browse all
                six vessels across five categories.
              </p>
              <Link
                to="/shop"
                data-cursor="cta"
                className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-forest border-b border-gold pb-1.5 hover:text-gold-dark transition-colors self-start sm:self-end"
              >
                <span>Shop All 6 Formulations</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={1.6} />
              </Link>
            </div>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 xl:gap-9 reveal reveal-delay-1 ${
              editVisible ? 'is-visible' : ''
            }`}
          >
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Editorial Category Index Bar */}
          <div className="mt-14 pt-8 border-t border-beige-dark flex flex-wrap items-center justify-between gap-4">
            <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal-subtle">
              Browse by Category
            </span>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {CATEGORIES.filter((c) => c !== 'All').map((category) => (
                <Link
                  key={category}
                  to={`/shop?category=${encodeURIComponent(category)}`}
                  className="border border-beige-dark bg-beige-light/45 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-forest transition-all duration-300 hover:bg-forest hover:border-forest hover:text-ivory"
                >
                  {category}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BrandStory />
      <IngredientJournal />
      <RoutineBuilder />
      <AurelleDifference />
      <Testimonials />
      <Newsletter />
    </div>
  )
}
