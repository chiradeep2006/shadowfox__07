import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Minus, Plus, Star, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatINR } from '../utils/formatPrice'

export default function QuickViewModal() {
  const { quickViewProduct: product, setQuickViewProduct, addToCart } = useCart()
  const [qty, setQty] = useState(1)

  useEffect(() => {
    setQty(1)
  }, [product])

  useEffect(() => {
    if (!product) return
    const onKey = (e) => {
      if (e.key === 'Escape') setQuickViewProduct(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [product, setQuickViewProduct])

  if (!product) return null

  const handleAdd = () => {
    addToCart(product, qty, true)
    setQuickViewProduct(null)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div
        className="absolute inset-0 bg-forest-dark/50 backdrop-blur-[3px] animate-fade-in"
        onClick={() => setQuickViewProduct(null)}
      />

      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-ivory border border-beige-dark shadow-elevated animate-modal-reveal grid grid-cols-1 md:grid-cols-12">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center bg-ivory/90 border border-beige-dark text-charcoal hover:bg-forest hover:text-ivory transition-colors"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>

        {/* Image */}
        <div className="md:col-span-5 bg-beige-light aspect-[3/4] md:aspect-auto">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Details */}
        <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-dark">
              <span>{product.category}</span>
              <span className="h-1 w-1 rounded-full bg-gold" />
              <span>{product.routineStep}</span>
            </div>

            <h2
              id="quick-view-title"
              className="mt-3 font-serif text-3xl sm:text-4xl font-light text-forest leading-tight"
            >
              {product.name}
            </h2>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-charcoal-subtle">
              {product.subtitle} · {product.volume}
            </p>

            <div className="mt-4 flex items-center gap-4">
              <span className="font-serif text-3xl text-forest">{formatINR(product.price)}</span>
              <span className="inline-flex items-center gap-1.5 text-xs text-charcoal-subtle">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                <span className="text-charcoal font-medium">
                  {product.sampleRating.toFixed(1)}
                </span>
                <span>({product.sampleReviews} sample reviews)</span>
              </span>
            </div>

            <p className="mt-5 text-sm leading-[1.78] text-charcoal-muted font-light">
              {product.description}
            </p>

            {/* Key ingredient highlights */}
            <div className="mt-6 border-t border-beige-dark pt-5">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-forest mb-3">
                Notable Ingredients
              </p>
              <div className="flex flex-wrap gap-2">
                {product.keyIngredients.slice(0, 3).map((ing) => (
                  <span
                    key={ing.name}
                    className="border border-beige-dark bg-beige-light/60 px-3 py-1.5 text-[11px] text-charcoal"
                  >
                    {ing.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-beige-dark space-y-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Quantity */}
              <div className="inline-flex items-center justify-between border border-beige-dark bg-ivory px-2 h-12 sm:w-32">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2 text-charcoal hover:text-forest"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="text-sm font-medium text-forest w-6 text-center">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="p-2 text-charcoal hover:text-forest"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                data-cursor="add"
                onClick={handleAdd}
                className="btn-primary flex-1 h-12 active:scale-[0.98]"
              >
                Add to Cart — {formatINR(product.price * qty)}
              </button>
            </div>

            <Link
              to={`/product/${product.id}`}
              onClick={() => setQuickViewProduct(null)}
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-forest hover:text-gold-dark transition-colors"
            >
              <span>View Full Formulation &amp; Usage</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
