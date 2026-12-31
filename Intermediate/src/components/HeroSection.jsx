import { Link } from 'react-router-dom'
import { ArrowRight, ArrowDownRight } from 'lucide-react'
import MagneticButton from './MagneticButton'
import { formatINR } from '../utils/formatPrice'

export default function HeroSection() {
  const scrollToPhilosophy = (e) => {
    e.preventDefault()
    document.getElementById('philosophy')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative overflow-hidden bg-ivory border-b border-beige-dark/60">
      {/* Subtle architectural background tone split on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[44%] bg-beige/45"
      />

      <div className="container-editorial relative py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-center">
          {/* Left Editorial Typography Column */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center animate-fade-up">
            <div className="eyebrow mb-7">
              <span>Aurelle · Edition 01</span>
            </div>

            <h1 className="font-serif text-[clamp(3.2rem,6.2vw,5.9rem)] font-light leading-[0.97] tracking-[-0.015em] text-forest uppercase">
              Your Skin.
              <br />
              <span className="italic font-normal text-forest-light">Your Science.</span>
              <br />
              Your Glow.
            </h1>

            <div className="mt-8 flex items-start gap-5 max-w-md">
              <span className="mt-3 h-[1px] w-10 bg-gold shrink-0" aria-hidden="true" />
              <p className="text-[15px] sm:text-base leading-[1.75] text-charcoal-muted font-light">
                Thoughtfully formulated skincare designed to make every step of your routine meaningful.
              </p>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <MagneticButton className="w-full sm:w-auto">
                <Link to="/shop" data-cursor="cta" className="btn-primary group w-full sm:w-auto">
                  <span>Shop Collection</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5"
                    strokeWidth={1.6}
                  />
                </Link>
              </MagneticButton>
              <MagneticButton className="w-full sm:w-auto" strength={0.18} maxOffset={6}>
                <a
                  href="#philosophy"
                  onClick={scrollToPhilosophy}
                  data-cursor="pointer"
                  className="btn-outline group w-full sm:w-auto"
                >
                  <span>Discover Our Philosophy</span>
                  <ArrowDownRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </a>
              </MagneticButton>
            </div>

            {/* Minimal editorial metadata strip */}
            <div className="mt-14 pt-8 border-t border-beige-dark/90 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg">
              <div>
                <p className="font-serif text-xl sm:text-2xl text-forest">06</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-charcoal-subtle">
                  Core Formulations
                </p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl text-forest">100%</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-charcoal-subtle">
                  Fragrance-Free Focus
                </p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl text-forest">AM/PM</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-charcoal-subtle">
                  Ritual Architecture
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Still-Life Photography */}
          <div className="lg:col-span-6 xl:col-span-6 relative">
            <div className="relative mx-auto max-w-[540px] lg:max-w-none">
              {/* Architectural offset champagne gold frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -right-4 bottom-8 left-8 border border-gold/45 pointer-events-none"
              />

              <div
                data-cursor="image"
                className="relative overflow-hidden bg-beige aspect-[3/4] shadow-elevated group"
              >
                <img
                  src="/images/hero.jpg"
                  alt="AURELLE deep forest green serum dropper bottle and matte ivory ceramic cream jar on travertine limestone"
                  className="h-full w-full object-cover object-center transition-transform duration-[1200ms] ease-luxury group-hover:scale-[1.04]"
                />
                {/* Very subtle bottom vignette for quiet label legibility */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-forest-dark/35 via-forest-dark/10 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-ivory">
                  <span className="text-[10px] uppercase tracking-[0.22em]">
                    No. 03 &amp; No. 04 · Travertine Study
                  </span>
                  <span className="hidden sm:inline text-[10px] uppercase tracking-[0.2em] text-gold-light">
                    Paris · Studio
                  </span>
                </div>
              </div>

              {/* Floating minimalist editorial callout card */}
              <Link
                to="/product/aurelle-hydrating-moisturiser"
                data-cursor="product"
                className="group relative sm:absolute sm:-bottom-7 sm:-left-10 mt-4 sm:mt-0 block bg-ivory border border-beige-dark p-5 sm:p-6 sm:w-[270px] shadow-elevated transition-transform duration-500 ease-luxury hover:-translate-y-1"
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-gold-dark">
                  <span>Featured Vessel</span>
                  <span>{formatINR(699)}</span>
                </div>
                <p className="mt-2 font-serif text-xl text-forest group-hover:text-forest-light transition-colors">
                  Hydrating Moisturiser
                </p>
                <p className="mt-1 text-xs leading-relaxed text-charcoal-subtle">
                  Bio-identical lipids &amp; colloidal oat in a matte ceramic-glass jar.
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-forest">
                  Inspect Formula
                  <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
