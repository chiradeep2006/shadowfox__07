import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, RotateCcw, ShoppingBag } from 'lucide-react'
import { PRODUCTS, ROUTINE_OPTIONS } from '../data/products'
import { useCart } from '../context/CartContext'
import { useReveal } from '../hooks/useReveal'
import MagneticButton from './MagneticButton'
import { formatINR } from '../utils/formatPrice'

export default function RoutineBuilder() {
  const { ref, visible } = useReveal()
  const { addMultipleToCart } = useCart()
  const [skinType, setSkinType] = useState('dry')
  const [goal, setGoal] = useState('daily')
  const [pace, setPace] = useState('complete')

  const recommended = useMemo(() => {
    const cleanser = PRODUCTS.find((p) => p.id === 'aurelle-gentle-cleanser')

    const treat =
      goal === 'texture'
        ? PRODUCTS.find((p) => p.id === 'aurelle-retinol-night-serum')
        : skinType === 'sensitive' || skinType === 'combination'
        ? PRODUCTS.find((p) => p.id === 'aurelle-niacinamide-serum')
        : PRODUCTS.find((p) => p.id === 'aurelle-vitamin-c-serum')

    const moisturiser = PRODUCTS.find((p) => p.id === 'aurelle-hydrating-moisturiser')
    const spf = PRODUCTS.find((p) => p.id === 'aurelle-spf-50-sunscreen')

    const steps =
      pace === 'essential' ? [cleanser, moisturiser, spf] : [cleanser, treat, moisturiser, spf]

    return steps.filter(Boolean)
  }, [skinType, goal, pace])

  const bundleTotal = recommended.reduce((sum, p) => sum + p.price, 0)

  const handleReset = () => {
    setSkinType('dry')
    setGoal('daily')
    setPace('complete')
  }

  return (
    <section
      id="routine"
      ref={ref}
      className="bg-beige/45 py-20 sm:py-28 lg:py-32 border-b border-beige-dark/60"
    >
      <div className="container-editorial">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-xl">
            <div className="eyebrow mb-5">Build Your Routine</div>
            <h2 className="font-serif text-[clamp(2.4rem,4.2vw,3.7rem)] font-light leading-[1.06] text-forest">
              A Ritual Shaped <span className="italic">Around You</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-charcoal-subtle hover:text-forest transition-colors self-start md:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Reset Preferences</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Interactive Selector Controls */}
          <div className="lg:col-span-5 space-y-9">
            {/* Step 1 */}
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-dark mb-4">
                01 · How does your skin usually feel?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ROUTINE_OPTIONS.skinTypes.map((opt) => {
                  const active = skinType === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSkinType(opt.id)}
                      className={`text-left p-4 border transition-all duration-300 ${
                        active
                          ? 'bg-forest border-forest text-ivory shadow-soft'
                          : 'bg-ivory border-beige-dark text-charcoal hover:border-forest/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-xl">{opt.label}</span>
                        {active && <Check className="h-3.5 w-3.5 text-gold-light shrink-0" />}
                      </div>
                      <p
                        className={`mt-1 text-[11px] font-light ${
                          active ? 'text-ivory/75' : 'text-charcoal-subtle'
                        }`}
                      >
                        {opt.desc}
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 2 */}
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-dark mb-4">
                02 · Primary ritual focus
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ROUTINE_OPTIONS.goals.map((opt) => {
                  const active = goal === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGoal(opt.id)}
                      className={`text-left p-4 border transition-all duration-300 ${
                        active
                          ? 'bg-forest border-forest text-ivory shadow-soft'
                          : 'bg-ivory border-beige-dark text-charcoal hover:border-forest/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-xl">{opt.label}</span>
                        {active && <Check className="h-3.5 w-3.5 text-gold-light shrink-0" />}
                      </div>
                      <p
                        className={`mt-1 text-[11px] font-light ${
                          active ? 'text-ivory/75' : 'text-charcoal-subtle'
                        }`}
                      >
                        {opt.desc}
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 3 */}
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-dark mb-4">
                03 · Daily rhythm length
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ROUTINE_OPTIONS.pace.map((opt) => {
                  const active = pace === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPace(opt.id)}
                      className={`text-left p-4 border transition-all duration-300 ${
                        active
                          ? 'bg-forest border-forest text-ivory shadow-soft'
                          : 'bg-ivory border-beige-dark text-charcoal hover:border-forest/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-xl">{opt.label}</span>
                        {active && <Check className="h-3.5 w-3.5 text-gold-light shrink-0" />}
                      </div>
                      <p
                        className={`mt-1 text-[11px] font-light ${
                          active ? 'text-ivory/75' : 'text-charcoal-subtle'
                        }`}
                      >
                        {opt.desc}
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Curated Ritual Prescription Card */}
          <div className="lg:col-span-7 bg-ivory border border-beige-dark p-6 sm:p-10 shadow-soft">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-beige-dark pb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold-dark">
                  Suggested Sequence
                </p>
                <h3 className="font-serif text-3xl text-forest mt-1">
                  Your {recommended.length}-Step Aurelle Edit
                </h3>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal-subtle">
                  Ritual Subtotal
                </p>
                <p className="font-serif text-3xl text-forest">{formatINR(bundleTotal)}</p>
              </div>
            </div>

            <div className="divide-y divide-beige-dark/80 my-4">
              {recommended.map((product, index) => (
                <div
                  key={product.id}
                  className="py-5 flex items-center gap-4 sm:gap-6 animate-fade-in"
                >
                  <span className="text-[11px] font-medium tracking-[0.2em] text-gold-dark w-6 shrink-0">
                    0{index + 1}
                  </span>
                  <Link
                    to={`/product/${product.id}`}
                    className="h-20 w-16 sm:h-24 sm:w-20 shrink-0 overflow-hidden bg-beige-light border border-beige-dark/60"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal-subtle">
                      {product.category} · {product.timeOfDay}
                    </p>
                    <Link
                      to={`/product/${product.id}`}
                      className="font-serif text-xl sm:text-2xl text-forest hover:text-forest-light transition-colors block truncate"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-xs text-charcoal-muted font-light line-clamp-1">
                      {product.subtitle}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-serif text-xl text-forest">{formatINR(product.price)}</p>
                    <Link
                      to={`/product/${product.id}`}
                      className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] text-gold-dark hover:text-forest mt-1"
                    >
                      Details
                      <ArrowRight className="h-2.5 w-2.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-beige-dark flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <p className="text-[11px] leading-relaxed text-charcoal-subtle max-w-xs">
                Illustrative routine guide based on product textures—not a substitute for
                dermatological advice.
              </p>
              <MagneticButton className="w-full sm:w-auto shrink-0" strength={0.18} maxOffset={6}>
                <button
                  type="button"
                  data-cursor="cta"
                  onClick={() => addMultipleToCart(recommended)}
                  className="btn-primary w-full sm:w-auto shrink-0 group"
                >
                  <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>Add Full Routine — {formatINR(bundleTotal)}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
